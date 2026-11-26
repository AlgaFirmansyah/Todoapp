
import pool from '../../../database/postgres/pool.js';

class NoteRepositories {
  async createNote({ title, body, tags, owner }) {
    const query = {
      text: `
        INSERT INTO notes (title, body, tags, owner)
        VALUES ($1, $2, $3, $4)
        RETURNING id, title, body, tags
      `,
      values: [title, body, tags, owner],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getNotes(owner) {
    const query = {
      text: `
        SELECT id, title, body, tags
        FROM notes
        WHERE owner = $1
      `,
      values: [owner],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getNoteById(id) {
    const query = {
      text: `
        SELECT id, title, body, tags
        FROM notes
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async editNote({ id, title, body, tags }) {
    const query = {
      text: `
        UPDATE notes
        SET title = $1, body = $2, tags = $3
        WHERE id = $4
        RETURNING id, title, body, tags
      `,
      values: [title, body, tags, id],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async deleteNote(id) {
    const query = {
      text: `
        DELETE FROM notes
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    return result.rows[0]?.id;
  }

  // Memverifikasi pemilik catatan
  async verifyNoteOwner(id, owner) {
    const query = {
      text: `
        SELECT owner
        FROM notes
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    const note = result.rows[0];

    if (!note || note.owner !== owner) {
      return null;
    }

    return note;
  }
}

export default NoteRepositories;
