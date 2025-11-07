export interface User {
  data: {
    id: number;
    first_name?: string;
    last_name?: string;
    phone_number?: string;
    username?: string;
    email?: string;
    rule?: string;
    birthdate?: string;
    gender?: string;
    path_photo?: string;
    active?: boolean;
    deleted?: boolean;
  } | null;
  resetToken: string | null;
  token: string | null;
  status: boolean;
  created_at?: string;
  updated_at?: string;
  // mensagens de erro ou sucesso
  message: string | null;
  
}

