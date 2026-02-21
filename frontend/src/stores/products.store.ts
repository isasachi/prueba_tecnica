import { create } from 'zustand';
import type { Product } from '../types';
import type { CreateProductData } from '../services/products.service';
import { productsService } from '../services/products.service';

interface ProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  createProduct: (data: CreateProductData) => Promise<boolean>;
  updateProduct: (id: number, data: Partial<CreateProductData>) => Promise<boolean>;
  deleteProduct: (id: number) => Promise<boolean>;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await productsService.getAll();
      set({ products: response.data, loading: false });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      set({ error: error.response?.data?.message || 'Error fetching products', loading: false });
    }
  },
  createProduct: async (data: CreateProductData) => {
    try {
      const response = await productsService.create(data);
      set({ products: [...get().products, response.data] });
      return true;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      set({ error: error.response?.data?.message || 'Error creating product' });
      return false;
    }
  },
  updateProduct: async (id: number, data: Partial<CreateProductData>) => {
    try {
      const response = await productsService.update(id, data);
      set({
        products: get().products.map((p) => (p.id === id ? response.data : p)),
      });
      return true;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      set({ error: error.response?.data?.message || 'Error updating product' });
      return false;
    }
  },
  deleteProduct: async (id: number) => {
    try {
      await productsService.delete(id);
      set({ products: get().products.filter((p) => p.id !== id) });
      return true;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      set({ error: error.response?.data?.message || 'Error deleting product' });
      return false;
    }
  },
}));
