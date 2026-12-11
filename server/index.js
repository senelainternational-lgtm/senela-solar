import 'dotenv/config';
import express from 'express';
import { handleEnquiryRequest } from './enquiryHandler.js';

const app = express();
const port = Number(process.env.PORT) || 3001;
const allowedOrigins = new Set([
  process.env.CLIENT_ORIGIN,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  
].filter(Boolean));

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use((req, res, next) => {
  const origin = req.get('origin');

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  return next();
});

app.post('/api/enquiries/submit/', handleEnquiryRequest);

app.listen(port, () => {
  console.log(`Enquiry API listening on port ${port}`);
});