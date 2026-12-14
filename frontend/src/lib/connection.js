import { io } from 'socket.io-client';
import { userData } from '../stores/userDataStore.js';
import { auth } from '../stores/authStore.js';

let socket = io({
  autoConnect: false,
});

socket.on('connect_error', () => {
  if (!socket.active) {
    // refetch auth if connection is refused to make sure that session is still good
    auth.init();
  }
});

socket.on('connect', () => {
  userData.load();
});

socket.on('userData:changed', () => {
  userData.load();
});

function connect() {
  socket.connect();
}

function disconnect() {
  socket.disconnect();
}

export default {
  connect,
  disconnect,
}