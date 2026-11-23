
import { Router } from 'express';
import notesRoutes from '../services/notes/routes/index.js';

const router = Router();

router.use(notesRoutes);

export default router;