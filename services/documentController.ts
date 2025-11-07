import api from "@/lib/axios";
import { CreateDocumentDTO } from "../types/document/create.dto";
import { UpdateDocumentDTO } from "../types/document/update.dto";

const DocumentController = {
  // CREATE
  create: async (data: Partial<CreateDocumentDTO>): Promise<any> => {
    const response = await api.post<any>("/documents", data);
    return response.data;
  },

  // READ ALL
  getAll: async () => {
    const response = await api.get<any[]>("/documents");
    return response.data;
  },

  // READ ONE
  getOne: async (id: number): Promise<any> => {
    const response = await api.get<any>(`/documents/${id}`);
    return response.data;
  },

  // UPDATE
  update: async (id: number, data: Partial<UpdateDocumentDTO>): Promise<any> => {
    const response = await api.patch<any>(`/documents/${id}`, data);
    return response.data;
  },

  // DELETE
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/documents/${id}`);
    return response.data;
  },
};

export default DocumentController;
