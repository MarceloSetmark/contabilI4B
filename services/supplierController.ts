import api from "@/lib/axios";
import { CreateSupplierDTO } from "@/types/supplier/create.dto";
import { UpdateSupplierDTO } from "@/types/supplier/update.dto";

const SupplierController = {
  // CREATE
  create: async (data: Partial<CreateSupplierDTO>): Promise<any> => {
    const response = await api.post<any>("/suppliers", data);
    return response.data;
  },

  // READ ALL
  getAll: async () => {
    const response = await api.get<any[]>("/suppliers");
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/suppliers/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateSupplierDTO>): Promise<any> => {
    const response = await api.patch<any>(`/suppliers/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/suppliers/${id}`);
    return response.data;
  },
};

export default SupplierController;
