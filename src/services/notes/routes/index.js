
import express from 'express';

import {
  createNote,
  getNotes,
  getNoteById,
  editNoteById,
  deleteNoteById,
} from '../../notes/controller/note-controller.js';

import validate, {
  validateQuery,
} from '../../../middlewares/validate.js';

import {
  notePayloadSchema,
  noteQuerySchema,
  noteUpdatePayloadSchema,
} from '../../notes/validator/schema.js';

import authenticateToken from '../../../middlewares/auth.js';

const router = express.Router();

// Create Note
router.post(
  '/notes',
  authenticateToken,
  validate(notePayloadSchema),
  createNote
);

// Get All Notes
router.get(
  '/notes',
  authenticateToken,
  validateQuery(noteQuerySchema),
  getNotes
);

// Get Note By ID
router.get(
  '/notes/:id',
  authenticateToken,
  getNoteById
);

// Update Note
router.put(
  '/notes/:id',
  authenticateToken,
  validate(noteUpdatePayloadSchema),
  editNoteById
);

// Delete Note
router.delete(
  '/notes/:id',
  authenticateToken,
  deleteNoteById
);

export default router;
