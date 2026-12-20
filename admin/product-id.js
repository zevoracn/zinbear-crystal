
(function () {
  if (!window.CMS || !window.zinbearSupabase) {
    console.error("ZINBEAR: CMS or Supabase is not ready.");
    return;
  }

  window.CMS.registerEventListener({
    name: "preSave",

    handler: async function ({ entry }) {

      // Only process the Products collection.
      // Skip Homepage Banners and all other collections.
      const collection = entry.get("collection");

      if (collection !== "products") {
        return;
      }

      const data = entry.get("data");

      const existingId = data.get("id");
      const existingCode = data.get("product_code");

      // Editing an existing product:
      // Preserve its original ID, code and publish date.
      if (existingId != null && existingCode) {
        return;
      }

      if (existingId != null || existingCode) {
        throw new Error(
          "Product ID is incomplete. Please check this product."
        );
      }

      const supplierCode = data.get("supplier_code");

      if (
        typeof supplierCode !== "string" ||
        !/^\d{6}$/.test(supplierCode)
      ) {
        throw new Error(
          "Supplier Code must contain exactly 6 digits."
        );
      }

      const { data: sessionData, error: sessionError } =
        await window.zinbearSupabase.auth.getSession();

      if (sessionError || !sessionData.session) {
        throw new Error(
          "Supabase login expired. Please sign in again."
        );
      }

      const { data: result, error } =
        await window.zinbearSupabase.functions.invoke(
          "generate-product-id",
          {
            body: {
              supplier_code: supplierCode
            }
          }
        );

      if (error) {
        throw new Error(
          "Product ID generation failed: " + error.message
        );
      }

      if (
        !result ||
        !result.success ||
        typeof result.product_code !== "string"
      ) {
        throw new Error("Invalid product ID response.");
      }

      const match = result.product_code.match(
        /^\d{6}zinbear(\d{4})$/
      );

      if (!match) {
        throw new Error("Generated product ID format is invalid.");
      }

      const internalId = Number(match[1]);

      // Automatically record the local publishing date.
      const now = new Date();

      const publishedAt = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
      ].join("-");

      return data
        .set("id", internalId)
        .set("product_code", result.product_code)
        .set("published_at", publishedAt);
    }
  });

  console.info("ZINBEAR product ID listener registered.");
})();
