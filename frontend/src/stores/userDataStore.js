import { writable } from "svelte/store";
import userDataFetch from "../lib/userDataFetch.js";

function userDataStore() {

  const { subscribe, set, update } = writable({ loading: true, error: null, recipients: null});

  return {
    subscribe,
    load: async () => {
      const { data, error } = await userDataFetch.getUserData();

      if (error) {
        update((state) => ({ ...state, loading: false, error: error }));
        return;
      }

      const recipients = data.recipients;
      set({ loading: false, error: null, recipients: recipients });
    },
    reset: () => {
      set({ loading: true, error: null, recipients: null });
    },
    addRecipient: async (name) => {
      const { data, error } = await userDataFetch.postRecipient({ name: name });
      
      if (error) {
        update((state) => ({ ...state, error }));
        return { data: null, error }
      }

      return { data, error: null }
    }
  }
}

export const userData = userDataStore();