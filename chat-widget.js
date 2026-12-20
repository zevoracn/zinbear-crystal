
(function () {
  const SUPABASE_URL = "https://voaxmqminqihgwpbqrsl.supabase.co";
  const SUPABASE_KEY = "sb_publishable_s3fgiAUbDqCjYGqWtPbXww_sjt4Ma5h";

  if (!window.supabase) {
    console.error("ZINBEAR Chat: Supabase SDK not loaded.");
    return;
  }

  // 顾客聊天使用独立的登录存储
  const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
      auth: {
        storageKey: "zinbear_customer_chat_auth",
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false
      }
    }
  );

  // 首页没有产品 ID，使用 0 表示普通咨询
  const urlProductId = Number(
    new URLSearchParams(location.search).get("id")
  );

  const productId =
    Number.isInteger(urlProductId) && urlProductId > 0
      ? urlProductId
      : 0;

  const isGeneralInquiry = productId === 0;

  let conversationId = null;
  let channel = null;
  let sending = false;

  const style = document.createElement("style");

  style.textContent = `
    #zb-chat-panel {
      position: fixed;
      right: 24px;
      bottom: 90px;
      width: min(360px, calc(100vw - 32px));
      height: 470px;
      max-height: calc(100vh - 130px);
      background: #fff;
      border: 1px solid #e9e3dc;
      box-shadow: 0 8px 35px #0002;
      z-index: 99999;
      display: none;
      flex-direction: column;
      font-family: Arial, sans-serif;
    }

    #zb-chat-panel.open {
      display: flex;
    }

    #zb-chat-header {
      padding: 17px 18px;
      background: #f8f5f1;
      border-bottom: 1px solid #eee7df;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    #zb-chat-header strong {
      font-size: 14px;
      letter-spacing: 1px;
      color: #55483e;
    }

    #zb-chat-close {
      border: 0;
      background: transparent;
      font-size: 23px;
      cursor: pointer;
      color: #776b61;
    }

    #zb-chat-product {
      padding: 10px 16px;
      font-size: 11px;
      color: #93877c;
      border-bottom: 1px solid #f0ece7;
    }

    #zb-chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 15px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: #fff;
    }

    .zb-chat-message {
      max-width: 82%;
      padding: 10px 12px;
      font-size: 13px;
      line-height: 1.6;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    .zb-chat-message.customer {
      align-self: flex-end;
      background: #eee7df;
      color: #51463d;
    }

    .zb-chat-message.admin {
      align-self: flex-start;
      background: #f7f6f4;
      color: #51463d;
    }

    #zb-chat-status {
      padding: 7px 14px;
      min-height: 16px;
      font-size: 11px;
      color: #9a8d80;
    }

    #zb-chat-form {
      display: flex;
      padding: 12px;
      border-top: 1px solid #eee7df;
      gap: 8px;
    }

    #zb-chat-input {
      flex: 1;
      min-width: 0;
      padding: 11px;
      border: 1px solid #ddd5cc;
      outline: none;
      font-size: 13px;
    }

    #zb-chat-send {
      border: 0;
      padding: 0 15px;
      background: #756052;
      color: white;
      cursor: pointer;
      font-size: 12px;
    }

    #zb-chat-send:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    @media(max-width: 480px) {
      #zb-chat-panel {
        right: 12px;
        bottom: 78px;
        width: calc(100vw - 24px);
      }
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement("div");
  panel.id = "zb-chat-panel";

  panel.innerHTML = `
    <div id="zb-chat-header">
      <strong>CHAT WITH ZINBEAR</strong>
      <button id="zb-chat-close" type="button"
        aria-label="Close chat">×</button>
    </div>

    <div id="zb-chat-product"></div>

    <div id="zb-chat-messages"></div>

    <div id="zb-chat-status">
      Send us a message. We'll reply as soon as possible.
    </div>

    <form id="zb-chat-form">
      <input id="zb-chat-input"
        type="text"
        maxlength="2000"
        placeholder="Type your message..."
        autocomplete="off"
        required>

      <button id="zb-chat-send" type="submit">SEND</button>
    </form>
  `;

  document.body.appendChild(panel);

  const messagesBox =
    document.getElementById("zb-chat-messages");

  const statusBox =
    document.getElementById("zb-chat-status");

  const input =
    document.getElementById("zb-chat-input");

  const sendButton =
    document.getElementById("zb-chat-send");

  function showStatus(message) {
    statusBox.textContent = message;
  }

  // 消息 ID 去重
  function addMessage(message) {
    if (!message || !message.id) return;

    const existingMessage = messagesBox.querySelector(
      '[data-message-id="' + message.id + '"]'
    );

    if (existingMessage) return;

    const bubble = document.createElement("div");

    bubble.className =
      "zb-chat-message " +
      (message.sender_type === "admin" ? "admin" : "customer");

    bubble.dataset.messageId = message.id;

    bubble.textContent = message.message || "";

    messagesBox.appendChild(bubble);

    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  // 获取顾客匿名身份
  async function getCustomer() {
    const { data, error } = await client.auth.getSession();

    if (error) throw error;

    if (data.session) {
      return data.session.user;
    }

    const result = await client.auth.signInAnonymously();

    if (result.error) throw result.error;

    return result.data.user;
  }

  // 加载历史消息
  async function loadMessages() {
    const { data, error } = await client
      .from("chat_messages")
      .select("id, sender_type, message, created_at")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (error) throw error;

    messagesBox.innerHTML = "";

    (data || []).forEach(addMessage);
  }

  // 初始化聊天
  async function startChat() {
    if (conversationId) return;

    showStatus("Connecting...");

    const customer = await getCustomer();

    console.log("ZINBEAR customer UID:", customer.id);
    console.log("Is anonymous:", customer.is_anonymous);

    let productName;

    if (isGeneralInquiry) {
      productName = "General Inquiry";
    } else {
      productName =
        document.getElementById("product-name")?.textContent.trim()
        || "ZINBEAR Product";
    }

    // 显示当前咨询类型
    document.getElementById("zb-chat-product").textContent =
      isGeneralInquiry
        ? "General Inquiry"
        : "Product No. " + productId + " · " + productName;

    // 查找已有开放会话
    const { data: existing, error: findError } = await client
      .from("chat_conversations")
      .select("id")
      .eq("customer_id", customer.id)
      .eq("product_id", productId)
      .eq("status", "open")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (findError) throw findError;

    if (existing) {
      conversationId = existing.id;
    } else {
      // 创建新会话
      const { data, error } = await client
        .from("chat_conversations")
        .insert({
          customer_id: customer.id,
          product_id: productId,
          product_name: productName
        })
        .select("id")
        .single();

      if (error) throw error;

      conversationId = data.id;
    }

    await loadMessages();

    if (channel) {
      await client.removeChannel(channel);
    }

    // 监听管理员回复
    channel = client
      .channel("zb-chat-" + conversationId)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: "conversation_id=eq." + conversationId
        },
        payload => {
          addMessage(payload.new);
        }
      )
      .subscribe();

    showStatus("Send us a message. We'll reply as soon as possible.");
  }

  // 关闭聊天窗口
  document.getElementById("zb-chat-close")
    .addEventListener("click", () => {
      panel.classList.remove("open");
    });

  // 打开聊天窗口
  function openChat(event) {
    if (event && typeof event.preventDefault === "function") {
      event.preventDefault();
    }

    panel.classList.add("open");

    startChat().catch(error => {
      console.error("ZINBEAR Chat:", error);

      console.error(
        "Chat error details:",
        JSON.stringify(error, Object.getOwnPropertyNames(error))
      );

      showStatus("Unable to connect. Please try again later.");
    });
  }

  // 产品详情页入口
  document.getElementById("chat-open")
    ?.addEventListener("click", openChat);

  // 首页 CONTACT 入口
  document.getElementById("contact-chat-open")
    ?.addEventListener("click", openChat);

  // 发送顾客消息
  document.getElementById("zb-chat-form")
    .addEventListener("submit", async event => {
      event.preventDefault();

      const message = input.value.trim();

      if (!message || !conversationId || sending) return;

      sending = true;
      sendButton.disabled = true;

      showStatus("Sending...");

      try {
        const { data, error: sessionError } =
          await client.auth.getSession();

        if (sessionError) throw sessionError;

        const customer = data.session?.user;

        if (!customer) {
          throw new Error("Customer session not found.");
        }

        const { data: inserted, error } = await client
          .from("chat_messages")
          .insert({
            conversation_id: conversationId,
            sender_id: customer.id,
            sender_type: "customer",
            message: message
          })
          .select("id, sender_type, message, created_at")
          .single();

        if (error) throw error;

        // 主动显示消息，Realtime 重复消息由 ID 去重
        addMessage(inserted);

        input.value = "";

        showStatus("Message sent.");

      } catch (error) {
        console.error("ZINBEAR Chat:", error);

        showStatus("Message failed. Please try again.");

      } finally {
        sending = false;
        sendButton.disabled = false;
      }
    });

})();
