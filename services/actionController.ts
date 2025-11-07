import api from "@/lib/axios";
import { CreateActionDTO } from "@/types/action/create.dto";
import { UpdateActionDTO } from "@/types/action/update.dto";

const ActionController = {
  // CREATE
  create: async (data: Partial<CreateActionDTO>): Promise<any> => {
    const response = await api.post<any>("/actions", data);
    return response.data;
  },

  // READ ALL
  getAll: async (param?:string|null ) => {
    let query = '';
    if(param!=null)query = `?${param}`;
    const response = await api.get<any[]>(`/actions${query}`);
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/actions/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateActionDTO>): Promise<any> => {
    const response = await api.patch<any>(`/actions/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/actions/${id}`);
    return response.data;
  },
};

export default ActionController;
