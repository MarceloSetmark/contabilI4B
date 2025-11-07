import api from "@/lib/axios";
import { CreateBankDTO } from "../types/bank/create.dto";

const BankController = {
  // CREATE
  create: async (data: Partial<CreateBankDTO>): Promise<any> => {
    const response = await api.post<any>("/banks", data);
    return response.data;
  },

  // READ ALL
  getAll: async (param?:string|null ) => {
    let query = '';
    if(param!=null)query = `?${param}`;
    const response = await api.get<any[]>(`/banks${query}`);
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/banks/${id}`);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/banks/${id}`);
    return response.data;
  },
};

export default BankController;
