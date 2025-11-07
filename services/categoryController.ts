import api from "@/lib/axios";
import { CreateBrandDTO } from "@/types/brand/create.dto";
import { UpdateBrandDTO } from "@/types/brand/update.dto";

const CategoryController = {
  // CREATE
  create: async (data: Partial<CreateBrandDTO>): Promise<any> => {
    const response = await api.post<any>("/categories", data);
    return response.data;
  },

  // READ ALL
  getAll: async () => {
    const response = await api.get<any[]>("/categories");
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/categories/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateBrandDTO>): Promise<any> => {
    const response = await api.patch<any>(`/categories/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/categories/${id}`);
    return response.data;
  },
};

export default CategoryController;
