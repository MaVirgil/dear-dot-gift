import { writable } from 'svelte/store';
import authFetch from '../util/authFetch.js';

function authStore() {
  const { subscribe, set, update } = writable({ loading: true, user: null });

  return {
    subscribe,
    init: async () => {
      const { result, error } = await authFetch.fetchCurrentUser();

      if (error) {
        set({ loading: false, user: null });
        return null;
      }

      if (result.error) {
        set({ loading: false, user: null });
        return result.error;
      }

      const user = result.data.user;
      set({ loading: false, user });
    },
    login: async (email, password) => {
      const { result, error } = await authFetch.login(email, password);

      if (error) {
        return { result: null, error };
      }

      if (!result.error) {
        const user = result.data.user;
        set({ loading: false, user });
      }

      return { result, error: null };
    },
    logout: async () => {
      const { result, error } = await authFetch.logout();

      if (error) {
        return error;
      }

      set({ loading: false, user: null });
    },
  };
}

export const auth = authStore();
