import { writable } from "svelte/store";
import userDataFetch from "../lib/userDataFetch.js";
import { auth } from "./authStore.js";

function userDataStore() {

  const { subscribe, set, update } = writable({ loading: true, error: null, recipients: null});

  async function load() {
    const { data, error } = await userDataFetch.getUserData();

    if (error) {
      update((state) => ({ ...state, loading: false, error: error }));
      return;
    }

    const recipients = data.recipients;
    set({ loading: false, error: null, recipients: recipients });
  }

  async function reset() {
    set({ loading: true, error: null, recipients: null });
  }

  async function addRecipient(name) {
    return await runFunction(
      async () => await userDataFetch.postRecipient({ name: name })
    );
  }

  async function editRecipient(name, id) {
    return await runFunction(
      async () => await userDataFetch.patchRecipient({ name }, id),
    );
  }

  async function deleteRecipient(id) {
    return await runFunction(
      async () => await userDataFetch.deleteRecipient(id)
    );
  }

  async function addOccasion(occasion, recipientId) {
    return await runFunction(
      async () => await userDataFetch.postOccasion(occasion, recipientId)
    );
  }

  async function editOccasion(occasion, id) {
    return await runFunction(
      async () => await userDataFetch.patchOccasion(occasion, id)
    );
  }

  async function deleteOccasion(id) {
    return await runFunction(
      async () => await userDataFetch.deleteOccasion(id)
    );
  }

  async function addGiftIdea(giftIdea, recipientId) {
    return await runFunction(
      async () => await userDataFetch.postGiftIdea(giftIdea, recipientId),
    );
  }

  async function editGiftIdea(giftIdea, id) {
    return await runFunction(
      async () => await userDataFetch.patchGiftIdea(giftIdea, id),
    );
  }

  async function deleteGiftIdea(id) {
    return await runFunction(
      async () => await userDataFetch.deleteGiftIdea(id),
    );
  }

  async function runFunction(func) {
    const { data, error } = await func();

    if (error) {
      if (error.error === 'unauthorized') {
        auth.expireSession();
      }
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  return {
    subscribe, 
    load, 
    reset, 
    addRecipient, 
    editRecipient,
    deleteRecipient,
    addOccasion,
    editOccasion,
    deleteOccasion,
    addGiftIdea,
    editGiftIdea,
    deleteGiftIdea,
  }
}

export const userData = userDataStore();