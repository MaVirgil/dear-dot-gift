import { writable } from 'svelte/store';
import authFetch from '../lib/authFetch.js';

function authStore() {
  const { subscribe, set, update } = writable({ loading: true, user: null });

  return {
    subscribe,
    init: async () => {
      const { data, error } = await authFetch.fetchCurrentUser();

      if (error) {
        set({ loading: false, user: null });
        return;
      }

      const user = data.user;
      set({ loading: false, user });
    },
    login: async (email, password) => {
      const { data, error } = await authFetch.login(email, password);

      if (error) {
        return { data: null, error };
      }

      const user = data.user;
      set({ loading: false, user });
      return { data, error: null };
    },
    logout: async () => {
      const { data, error } = await authFetch.logout();

      if (error) {
        return { data: null, error };
      }

      set({ loading: false, user: null });
      return { data: null, error: null };
    },
  };
}

export const auth = authStore();
