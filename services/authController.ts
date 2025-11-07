import api from "@/lib/axios";
import { Auth } from "@/types/Auth";
import { Register } from "@/types/Register";
import { Upload } from "@/types/Upload";
import { User } from "@/types/User";

const AuthController = {
  // auth
  auth: async (data: Partial<Auth>): Promise<User> => {
    const response = await api.post<User>("/auth", data);
    return response.data;
  },
  
  //upload
  upload: async (data: Partial<any>) => {
    const formData = new FormData();
    formData.append("path_photo", data.path_photo);
    const response = await api.post<User>("/upload", formData);
    return response.data;
  },

  register: async (data: Partial<Register>): Promise<any> => {
    const response = await api.post<User>("/register", data);
    return response.data;
  },

  //me
  me: async (): Promise<User> => {
    const response = await api.get<User>(`/me`);
    return response.data;
  },

  // profile
  profile: async (id: number, data: Partial<User>): Promise<User> => {
    const response = await api.put<User>(`/profile`, data);
    return response.data;
  },
  // password
  password: async (id: number, data: Partial<User>): Promise<User> => {
    const response = await api.post<User>(`/password`, data);
    return response.data;
  }
};

export default AuthController;
