export interface User {
  id?: number;
  nome: string;
  email: string;
  senha?: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}
