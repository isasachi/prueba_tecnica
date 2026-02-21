import { create } from 'zustand';
import type { User } from '../types';
import { usersService } from '../services/users.service';

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
}

export const useUsersStore = create<UsersState>((set) => ({
  users: [],
  loading: false,
  error: null,
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const response = await usersService.getAllUsers();
      const usersRole1 = response.data.filter((user) => user.rol === 1);
      set({ users: usersRole1, loading: false });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      set({ error: error.response?.data?.message || 'Error fetching users', loading: false });
    }
  },
}));
