
(function () {
  if (!window.CMS || !window.zinbearSupabase) {
    console.error("ZINBEAR: CMS or Supabase is not ready.");
    return;
  }

  window.CMS.registerEventListener({
    name: "preSave",

    handler: async function ({ entry }) {
      // Only process the Products collection.
      if (entry.get("collection") !== "products") {
        return;
      }

      const data = entry.get("data");

      const existingId = data.get("id");
      const existingCode = data.get("product_code");

      // Preserve existing product IDs.
      if (existingId && existingCode) {
        return;
      }

      // Never allocate a new number if only one ID exists.
      if (existingId || existingCode) {
        throw new Error(
          "Product ID is incomplete. Please check this product before saving."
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

      // Get the current Supabase login session.
      const { data: sessionData, error: sessionError } =
        await window.zinbearSupabase.auth.getSession();

      if (sessionError || !sessionData.session) {
        throw new Error(
          "Supabase login expired. Please sign in again."
        );
      }

      // Request automatic ID allocation.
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

      if (!result || !result.success || !result.product_code) {
        throw new Error("Invalid product ID response.");
      }

      // Extract the global sequence number.
      const match = result.product_code.match(
        /^\d{6}zinbear(\d+)$/
      );

      if (!match) {
        throw new Error("Generated product ID has an invalid format.");
      }

      const internalId = Number(match[1]);

      // Write both IDs into the product data.
      return data
        .set("id", internalId)
        .set("product_code", result.product_code);
    }
  });

  console.info("ZINBEAR automatic product ID listener registered.");
})();
