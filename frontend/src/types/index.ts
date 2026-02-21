export interface User {
  id: number;
  name: string;
  lastname: string;
  email: string;
  phone: string;
  document: string;
  country: string;
  date_register: string;
  gender: string;
  rol: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  brand: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SignupData {
  name: string;
  lastname: string;
  email: string;
  phone: string;
  document: string;
  country: string;
  date_register: string;
  gender: string;
  password: string;
  password_confirm: string;
  rol?: number;
}

export interface SigninData {
  email: string;
  password: string;
}

export interface AuthResponse {
  statusCode: number;
  message: string;
  data: {
    user: User;
    token: string;
    redirectTo: string | null;
  };
}

export interface ApiError {
  statusCode: number;
  message: string;
  details?: Array<{ path?: string; message: string }>;
}
