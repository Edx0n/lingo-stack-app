import { Router } from 'express';
import store from '../store/memory';
import { WordSchema } from '../schemas/word';
const router = Router();
router.get('/', (req, res) => res.json(Array.from(store.values())));
router.post('/', (req, res) => {
const result = WordSchema.safeParse(req.body);
if (!result.success) return res.status(400).json(result.error);
const id = Math.random().toString(36).substring(7);
const word = { id, ...result.data };
store.set(id, word);
res.status(201).json(word);
});
router.get('/:id', (req, res) => {
const word = store.get(req.params.id);
word ? res.json(word) : res.status(404).send('Not Found');
});
router.delete('/:id', (req, res) => {
store.delete(req.params.id) ? res.status(204).send() : res.status(404).send();
});
export default router;