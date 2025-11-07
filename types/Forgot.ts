export interface Forgot {
  email: string | null;
  status: boolean;
  created_at?: string;
  updated_at?: string;
  // mensagens de erro ou sucesso
  message: string | null;
  
}

