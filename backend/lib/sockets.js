import { Server } from 'socket.io';

let io = null;

export function initSocket(httpServer, session) {
  io = new Server(httpServer);
  io.engine.use(session);

  io.use((socket, next) => {
    const userId = socket.request.session?.userId;
    if (!userId) {
      return next(new Error('unauthorized'));
    }

    socket.data.userId = socket.request.session.userId;
    next();
  });

  io.on('connection', (socket) => {
    socket.join(`user:${socket.data.userId}`) // room used to sync data between clients used by the same user concurrently (e.g. phone + laptop)
    socket.join(`session:${socket.request.session.id}`) // room used to target specific socket when disconnecting a user after logout (without this a user would disconnect on every device when disconnecting on one device)
    // TODO: remove debug print statement
    console.log('A user connected with session id:', socket.request.session.id);
  });

}

function notifyUser(userId) {
  io?.to(`user:${userId}`).emit('userData:changed');
  // TODO: remove debug print statement
  console.log('sent userData:changed to user with id:', userId);
}

function disconnectSession(sessionId) {
  io?.to(`session:${sessionId}`).disconnectSockets(true);
  // TODO: remove debug print statement
  console.log('stopped connection for session with id:', sessionId);
}

export default {
  notifyUser,
  disconnectSession,
}