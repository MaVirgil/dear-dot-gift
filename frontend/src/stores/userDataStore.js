import { writable } from "svelte/store";
import userDataFetch from "../lib/userDataFetch.js";

function userDataStore() {

  const { subscribe, set, update } = writable({ loading: true, error: null, recipients: null});

  return {
    subscribe,
    load: async () => {
      const { data, error } = await userDataFetch.getUserData();

      if (error) {
        update((State) => ({ ...State, loading: false, error: error }));
        return null;
      }

      const recipients = data.recipients;
      set({ loading: false, error: null, recipients: recipients });
    },
  }
}

export const userData = userDataStore();