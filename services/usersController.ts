import api from "@/lib/axios";
import { User } from "@/types/User";

const UsersController = {
  // CREATE
  create: async (data: Partial<User>): Promise<User> => {
    const response = await api.post<User>("/users", data);
    return response.data;
  },

  // READ ALL
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>("/users");
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<User>): Promise<User> => {
    const response = await api.put<User>(`/users/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/users/${id}`);
    return response.data;
  },
};

export default UsersController;
