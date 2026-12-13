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
    next();
  });

  io.on('connection', (socket) => {
    console.log('A user connected');
  });

  return io;
}