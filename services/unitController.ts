import api from "@/lib/axios";
import { CreateUnitDTO } from "@/types/unit/create.dto";
import { UpdateUnitDTO } from "@/types/unit/update.dto";

const UnitController = {
  // CREATE
  create: async (data: Partial<CreateUnitDTO>): Promise<any> => {
    const response = await api.post<any>("/units", data);
    return response.data;
  },

  // READ ALL
  getAll: async () => {
    const response = await api.get<any[]>("/units");
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/units/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateUnitDTO>): Promise<any> => {
    const response = await api.patch<any>(`/units/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/units/${id}`);
    return response.data;
  },
};

export default UnitController;
