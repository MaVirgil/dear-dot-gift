import './config/env.js'
import express from 'express';
import path from 'node:path';
import config from './config/config.js';
import recipientsRouter from './routers/recipients.router.js';
import authRouter from './routers/auth.router.js';

const PORT = config.PORT;
const DIST_PATH = path.resolve(import.meta.dirname, '../frontend/dist');

const app = express();

app.disable('x-powered-by');
app.use(express.json());
app.use(express.static(DIST_PATH));

app.use(recipientsRouter);
app.use(authRouter);

app.get('/api/health', (req, res) => res.send({ data: 'OK' }));

/********************************
 * FALLBACKS FOR UNKNOWN ROUTES *
 ********************************/

// any request to a non-existing API-route should not return index.html
app.use('/api', (req, res) =>
  res.status(404).send({
    error: 'not_found',
    description: `'${req.method} ${req.path}' is not a valid route`,
  }),
);

// serve index.html on any request to a non-API route
app.get('/{*splat}', (req, res) => {
  res.sendFile(DIST_PATH + '/index.html');
});

app.listen(PORT, () => {
  console.log('App listening on port', PORT);
});
