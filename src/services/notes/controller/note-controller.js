
import NoteRepositories from '../repositories/note-repositories.js';
import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import AuthorizationError from '../../../exceptions/authorization-error.js';
import response from '../../../utils/response.js';

// Create Note
export const createNote = async (req, res, next) => {
  const { title, body, tags } = req.validated;
  const { id: owner } = req.user;

  const note = await NoteRepositories.createNote({
    title,
    body,
    tags,
    owner,
  });

  if (!note) {
    return next(new InvariantError('Catatan gagal ditambahkan'));
  }

  return response(res, 201, 'Catatan berhasil ditambahkan', note);
};

// Get All Notes
export const getNotes = async (req, res) => {
  const { id: owner } = req.user;

  const notes = await NoteRepositories.getNotes(owner);

  return response(res, 200, 'Catatan berhasil didapatkan', notes);
};

// Get Note By ID
export const getNoteById = async (req, res, next) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  const note = await NoteRepositories.getNoteById(id);

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  const ownerCheck = await NoteRepositories.verifyNoteOwner(id, owner);

  if (!ownerCheck) {
    return next(new AuthorizationError('Anda tidak berhak mengakses catatan ini'));
  }

  return response(res, 200, 'Catatan berhasil didapatkan', note);
};

// Update Note
export const editNoteById = async (req, res, next) => {
  const { id } = req.params;
  const { id: owner } = req.user;
  const { title, body, tags } = req.validated;

  const note = await NoteRepositories.getNoteById(id);

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  const ownerCheck = await NoteRepositories.verifyNoteOwner(id, owner);

  if (!ownerCheck) {
    return next(new AuthorizationError('Anda tidak berhak mengubah catatan ini'));
  }

  const updatedNote = await NoteRepositories.editNote({
    id,
    title,
    body,
    tags,
  });

  return response(res, 200, 'Catatan berhasil diperbarui', updatedNote);
};

// Delete Note
export const deleteNoteById = async (req, res, next) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  const note = await NoteRepositories.getNoteById(id);

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  const ownerCheck = await NoteRepositories.verifyNoteOwner(id, owner);

  if (!ownerCheck) {
    return next(new AuthorizationError('Anda tidak berhak menghapus catatan ini'));
  }

  await NoteRepositories.deleteNote(id);

  return response(res, 200, 'Catatan berhasil dihapus');
};