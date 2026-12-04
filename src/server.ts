import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import 'dotenv/config';

import { GoogleGenAI } from '@google/genai';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json());

app.post('/api/plan', async (req, res) => {
  const { destination, days, budget, interests } = req.body;
  const provider = process.env['AI_PROVIDER'] || 'mock';

  if (!destination || !days || !budget) {
    res.status(400).json({ error: 'Please provide a destination, trip length, and budget.' });
    return;
  }

  if (provider === 'mock') {
    res.json({
      plan: `Demo itinerary for ${destination}: ${days} days, ` +
        `${budget} budget. Interests: ${interests || 'general sightseeing'}.`,
    });
    return;
  }

  if (provider !== 'gemini') {
    res.status(501).json({
      error: `The "${provider}" provider has not been added yet.`,
    });
    return;
  }

  const apiKey = process.env['AI_API_KEY'];
  const model = process.env['AI_MODEL'];

  if (!apiKey || !model) {
    res.status(500).json({
      error: 'The Gemini API key or model is missing from the server configuration.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
      model,
      input:
        `Create a practical ${days}-day travel itinerary for ${destination}. ` +
        `The travel budget is ${budget}. ` +
        `The traveler's interests are: ${interests || 'general sightseeing'}. ` +
        `Organize the plan by day. Do not invent confirmed bookings or current prices.
        Format as plain text with a heading for each day. 
        Under each day, show Morning, Afternoon, and Evening on separate lines. 
        Leave a blank line between days, and do not use Markdown symbols.`,
        
    });

    const plan = interaction.output_text;
    
    if (!plan) {
      res.status(502).json({ error: 'Gemini returned an empty plan. Please try again.' });
      return;
    }

    res.json({ plan });
  } catch (error) {
    console.error('Gemini plan request failed:', error);
    res.status(502).json({
      error: 'Gemini could not create the plan right now. Please try again.',
    });
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
