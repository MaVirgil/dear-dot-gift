import './config/env.js';
import errors from './lib/errors.js';
import monitor from './routers/middleware/perfTest.js';
import express from 'express';
import { createServer } from 'node:http';
import session from './routers/middleware/session.js';
import path from 'node:path';
import config from './config/config.js';
import authRouter from './routers/auth.router.js';
import userDataRouter from './routers/userData.router.js';
import recipientsRouter from './routers/recipients.router.js';
import occasionsRouter from './routers/occasions.router.js';
import giftIdeasRouter from './routers/giftIdeas.router.js';
import sessionsService from './services/sessions.service.js';
import { initSocket } from './lib/sockets.js';
import { errorHandler } from './routers/middleware/errorHandler.js';
import { rateLimiter } from './routers/middleware/rateLimiter.js';

const app = express();
app.disable('x-powered-by');

const DIST_PATH = path.resolve(import.meta.dirname, '../frontend/dist');

if (config.MODE !== 'prod') {
  app.use(monitor);
}

app.use('/api', rateLimiter(5));

app.use(
  session,
  express.json(),
  express.static(DIST_PATH),
  authRouter,
  userDataRouter,
  recipientsRouter,
  occasionsRouter,
  giftIdeasRouter,
);


app.get('/api/health', (req, res) => res.send({ data: 'OK' }));

/********************************
 * FALLBACKS FOR UNKNOWN ROUTES *
********************************/

// any request to a non-existing API-route should return JSON error
app.use('/api', (req, res) => {
  const { httpCode, body } = errors.NOT_FOUND(`route: '${req.method} /api${req.path}'`)
  res.status(httpCode).send(body);
});

// serve index.html on any request to a non-API route
app.get('/{*splat}', (req, res) => {
  res.sendFile(DIST_PATH + '/index.html');
});

app.use(errorHandler());

// clear outdated sessions every hour
const ONE_HOUR_MS = 60 * 60 * 1000;
setInterval(async () => {
  try {
    const changes = await sessionsService.clearExpired();
    console.log(`${new Date().toISOString()}: cleared ${changes} expired sessions from database`);
  } catch (error) {
    console.log('scheduled cleanup failed:', error);
  }
}, ONE_HOUR_MS);

const server = createServer(app);
initSocket(server, session);

const PORT = config.PORT;
server.listen(PORT, () => {
  console.log('App listening on port', PORT);
});
