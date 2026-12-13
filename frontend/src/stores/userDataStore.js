import { writable } from "svelte/store";

function userDataStore() {

  const { subscribe, set, update } = writable(undefined);

  return {

  }
}