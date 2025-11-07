import api from "@/lib/axios";
import { CreateProductDTO } from "@/types/product/create.dto";
import { UpdateProductDTO } from "@/types/product/update.dto";

const ProductController = {
  // CREATE
  create: async (data: Partial<CreateProductDTO>): Promise<any> => {
    const response = await api.post<any>("/products", data);
    return response.data;
  },

  // READ ALL
  getAll: async (param?:string|null ) => {
    let query = '';
    if(param!=null)query = `?${param}`;
    const response = await api.get<any[]>(`/products${query}`);
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/products/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateProductDTO>): Promise<any> => {
    const response = await api.patch<any>(`/products/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/products/${id}`);
    return response.data;
  },
};

export default ProductController;
