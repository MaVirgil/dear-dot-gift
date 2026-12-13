import { io } from 'socket.io-client';
import { userData } from '../stores/userDataStore.js';

let socket = io({
  withCredentials: true,
  autoConnect: false,
});

socket.on('userData:changed', () => {
  console.log('got update from server!');
  userData.load();
});

function connect() {
  socket.connect();
}

function disconnect() {
  if (socket.connected) {
    socket.disconnect();
  }
}

export default {
  connect,
  disconnect,
}