import api from "@/lib/axios";


const StockController = {
  async getAll(query?: string) {
    const res = await api.get(`/stocks${query ? `?${query}` : ""}`);
    return res.data;
  },

  async create(data: any) {
    const res = await api.post("/stocks", data);
    return res.data;
  },

  async getBalance(productId: number) {
    const res = await api.get(`/stocks/balance/${productId}`);
    return res.data;
  },
};

export default StockController;