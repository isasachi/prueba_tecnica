import api from './api';
import type { Product } from '../types';

export interface CreateProductData {
  name: string;
  price: number;
  brand: string;
}

export interface ProductsResponse {
  statusCode: number;
  message: string;
  data: Product[];
}

export interface ProductResponse {
  statusCode: number;
  message: string;
  data: Product;
}

export const productsService = {
  async getAll(): Promise<ProductsResponse> {
    const response = await api.get('/products');
    return response.data;
  },

  async getById(id: number): Promise<ProductResponse> {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async create(data: CreateProductData): Promise<ProductResponse> {
    const response = await api.post('/products', data);
    return response.data;
  },

  async update(id: number, data: Partial<CreateProductData>): Promise<ProductResponse> {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<{ statusCode: number; message: string }> {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
