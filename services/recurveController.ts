import api from "@/lib/axios";
import { Forgot } from "@/types/Forgot";
import { Reset } from "@/types/Reset";

const RecurveController = {
  // CREATE
  resetPassword: async (data: Partial<Reset>): Promise<any> => {
    const response = await api.post<Reset>("/reset-password", data);
    return response.data;
  },
  forgotPassword: async (data: Partial<Forgot>): Promise<Forgot> => {
    const response = await api.post<Forgot>("/forgot-password", data);
    return response.data;
  },
};

export default RecurveController;
