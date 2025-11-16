import { apiFetch } from "./apiClient";
import { getData, saveData } from "./storage";

export const loadAndSyncInverntory = async () => {
    try {
        const localProducts = await getData("products");
        const localLastSync = await getData("productsLastSync");

        const query = localLastSync ? `?lastSyncTime=${localLastSync}` : "";
        const res = await apiFetch(`/api/products${query}`, { method: "GET" });

        if (res?.data?.products) {
            let updatedProducts = [];

            if (!localProducts) {
                updatedProducts = res.data.products;
            } else {
                const map = {};
                localProducts.forEach((item) => (map[item._id] = item));
                res.data.products.forEach((item) => (map[item._id] = item));
                updatedProducts = Object.values(map);
            }

            await saveData("products", updatedProducts);
            await saveData("productsLastSync", res.data.lastSyncTime);
        }
    } catch (e) {
        console.log("Sync Error:", e);
    }
}

export const loadAndSyncParties = async () => {
    try {
        const localParties = (await getData("parties")) || [];
        const cleanLocal = localParties.filter((p) => p && p._id);

        const lastSync = await getData("partiesLastSync");
        const query = lastSync ? `?lastSyncTime=${lastSync}` : "";

        const res = await apiFetch(`/api/parties${query}`, { method: "GET" });

        if (res?.data?.parties) {
            const serverParties = res.data.parties.filter((p) => p && p._id);

            let map = {};
            cleanLocal.forEach((p) => (map[p._id] = p));
            serverParties.forEach((p) => (map[p._id] = p));

            const merged = Object.values(map);

            await saveData("parties", merged);
            await saveData("partiesLastSync", res.data.lastSyncTime);
        }
    } catch (e) {
        console.log("Sync Error:", e);
    }
}

export const loadAndSyncBills = async () => {
  try {
    const lastUpdated = await getData("billLastUpdate");
    const existingBills = (await getData("bills")) || [];

    const url =
      "/api/bills" +
      (lastUpdated ? `?updatedAfter=${encodeURIComponent(lastUpdated)}` : "");

    const res = await apiFetch(url, { method: "GET" });

    if (!res.ok) {
      console.log("Sync failed, using existing data");
      return existingBills;
    }

    const newBills = res.data?.bills || [];
    const updatedAt = res.data?.lastUpdate || lastUpdated;

    // Merge: replace matching entries
    const merged = [
      ...newBills,
      ...existingBills.filter(
        (old) => !newBills.some((nb) => nb._id === old._id)
      ),
    ];

    await saveData("bills", merged);
    await saveData("billLastUpdate", updatedAt);

    return merged;
  } catch (err) {
    console.log("Sync error:", err);
    return await getData("bills");
  }
};