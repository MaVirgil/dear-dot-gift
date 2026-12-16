import { writable } from "svelte/store";
import userDataFetch from "../lib/userDataFetch.js";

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

  // TODO: refactor all of these crud functions to call same helper function
  async function addRecipient(name) {
    const { data, error } = await userDataFetch.postRecipient({ name: name });
    
    if (error) {
      return { data: null, error }
    }
  
    await load();
    return { data, error: null }
  }

  async function editRecipient(name, id) {
    const { data, error } = await userDataFetch.patchRecipient(
      { name },
      id,
    );

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function deleteRecipient(id) {
    const { data, error } = await userDataFetch.deleteRecipient(id);

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function addOccasion(occasion, recipientId) {
    const { data, error } = await userDataFetch.postOccasion(occasion, recipientId);

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function editOccasion(occasion, id) {
    const { data, error } = await userDataFetch.patchOccasion(occasion, id);

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function deleteOccasion(id) {
    const { data, error } = await userDataFetch.deleteOccasion(id);

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function addGiftIdea(giftIdea, recipientId) {
    const { data, error } = await userDataFetch.postGiftIdea(
      giftIdea,
      recipientId,
    );

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function editGiftIdea(giftIdea, id) {
    const { data, error } = await userDataFetch.patchGiftIdea(giftIdea, id);

    if (error) {
      return { data: null, error };
    }

    await load();
    return { data, error: null };
  }

  async function deleteGiftIdea(id) {
    const { data, error } = await userDataFetch.deleteGiftIdea(id);

    if (error) {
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