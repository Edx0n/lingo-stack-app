import express from 'express';
import wordRoutes from './routes/words';
import store from './store/memory';
const app = express();
app.use(express.json());
app.use('/api/words', wordRoutes);
app.get('/api/stats', (req, res) => {
const words = Array.from(store.values());
const langs = words.reduce((acc, w) => ({ ...acc, [w.language]: (acc[w.language] || 0) + 1 }), {} as Record<string, number>);
res.json({ total: words.length, languages: langs });
});
export default app;