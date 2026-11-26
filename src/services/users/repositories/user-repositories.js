
import bcrypt from 'bcrypt';

class UserRepositories {
  constructor(pool) {
    this._pool = pool;
  }

  // Memeriksa username
  async verifyNewUsername(username) {
    const query = {
      text: 'SELECT username FROM users WHERE username = $1',
      values: [username],
    };

    const result = await this._pool.query(query);

    return result.rows.length > 0;
  }

  // Menambahkan user baru
  async createUser({ username, password, fullname }) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = {
      text: `
        INSERT INTO users (username, password, fullname)
        VALUES ($1, $2, $3)
        RETURNING id, username, fullname
      `,
      values: [username, hashedPassword, fullname],
    };

    const result = await this._pool.query(query);

    return result.rows[0];
  }

  // Mendapatkan user berdasarkan ID
  async getUserById(id) {
    const query = {
      text: 'SELECT id, username, fullname FROM users WHERE id = $1',
      values: [id],
    };

    const result = await this._pool.query(query);

    return result.rows[0];
  }

  // Memverifikasi username dan password
  async verifyUserCredential(username, password) {
    const query = {
      text: 'SELECT id, password FROM users WHERE username = $1',
      values: [username],
    };

    const user = await this._pool.query(query);

    if (!user.rows.length) {
      return null;
    }

    const { id, password: hashedPassword } = user.rows[0];

    const isPasswordMatch = await bcrypt.compare(
      password,
      hashedPassword
    );

    if (!isPasswordMatch) {
      return null;
    }

    return id;
  }
}

export default UserRepositories;
