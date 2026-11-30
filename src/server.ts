import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import 'dotenv/config';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json());

app.post('/api/plan', (req, res) => {
  const { destination, days, budget, interests } = req.body;
  const provider = process.env['AI_PROVIDER'] || 'mock';

  if (!destination || !days || !budget) {
    res.status(400).json({ error: 'Please provide a destination, trip length, and budget.' });
    return;
  }

  if (provider !== 'mock') {
    res.status(501).json({
      error: `The "${provider}" provider has not been added yet.`,
    });
    return;
  }

  // Temporary response to check that the app can reach the server.
  res.json({
    plan: `Demo itinerary for ${destination}: ${days} days, ` +
      `${budget} budget. Interests: ${interests || 'general sightseeing'}.`,
  });
})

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
