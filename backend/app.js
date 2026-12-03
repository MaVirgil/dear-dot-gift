import './config/env.js'
import express from 'express';
import path from 'node:path';
import recipientRouter from './routers/recipient.router.js';
import config from './config/config.js';

const PORT = config.PORT;
const DIST_PATH = path.resolve(import.meta.dirname, '../frontend/dist');

const app = express();

app.disable('x-powered-by');
app.use(express.json());
app.use(express.static(DIST_PATH));

app.use(recipientRouter);

app.get('/api/health', (req, res) => res.send({ data: 'OK' }));

app.listen(PORT, () => {
  console.log('App listening on port', PORT);
});
