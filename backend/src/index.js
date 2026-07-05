import 'dotenv/config';
import { createApp } from './app.js';

const PORT = process.env.PORT || 4000;
createApp().listen(PORT, () => {
  console.log(`Sizzling Bites API listening on http://0.0.0.0:${PORT}`);
});
