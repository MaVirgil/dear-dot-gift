import './config/env.js'
import express from 'express';
import path from 'node:path';
import config from './config/config.js';
import authRouter from './routers/auth.router.js';
import userDataRouter from './routers/userData.router.js';
import recipientsRouter from './routers/recipients.router.js';
import occasionsRouter from './routers/occasions.router.js';
import giftIdeasRouter from './routers/giftIdeas.router.js';
import { errorHandler } from './routers/middleware/errorHandler.js';

const app = express();
app.disable('x-powered-by');

const DIST_PATH = path.resolve(import.meta.dirname, '../frontend/dist');

app.use(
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

// TODO: add global error handling on malformed JSON body

// any request to a non-existing API-route should not return index.html
app.use('/api', (req, res) =>
  res.status(404).send({
    error: 'not_found',
    description: `'${req.method} /api${req.path}' is not a valid route`,
  }),
);

// serve index.html on any request to a non-API route
app.get('/{*splat}', (req, res) => {
  res.sendFile(DIST_PATH + '/index.html');
});

app.use(errorHandler());

const PORT = config.PORT;
app.listen(PORT, () => {
  console.log('App listening on port', PORT);
});
