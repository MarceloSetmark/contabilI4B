import api from "@/lib/axios";
import { CreateClientDTO } from "@/types/client/create.dto";
import { UpdateClientDTO } from "@/types/client/update.dto";

const ClientController = {
  // CREATE
  create: async (data: Partial<CreateClientDTO>): Promise<any> => {
    const response = await api.post<any>("/clients", data);
    return response.data;
  },

  // READ ALL
  getAll: async () => {
    const response = await api.get<any[]>("/clients");
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/clients/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateClientDTO>): Promise<any> => {
    const response = await api.patch<any>(`/clients/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/clients/${id}`);
    return response.data;
  },
};

export default ClientController;
