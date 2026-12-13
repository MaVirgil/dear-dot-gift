import { writable } from "svelte/store";
import userDataFetch from "../lib/userDataFetch.js";

function userDataStore() {

  const { subscribe, set, update } = writable({ loading: true, error: null, recipients: null});

  return {
    subscribe,
    load: async () => {
      const { result, error } = await userDataFetch.getUserData();

      if (error) {
        set({ loading: false, error: error, recipients: null });
        return null;
      }

      if (result.error) {
        set({ loading: false, error: result.error, recipients: null });
        return null;
      }

      const recipients = result.data.recipients;
      console.log(recipients);
      set({ loading: false, error: null, recipients: recipients });
    },
  }
}

export const userData = userDataStore();