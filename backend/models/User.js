const db = require('../config/db');

class User {
    static async findByEmail(email) {
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0]; //Return the first user found (should be unique)
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT id, username, email, role, created_at FROM users WHERE id = ?', [id]);
        return rows[0]; //Return the first user found (should be unique)
    }
    static async create(username, email, passwordHash, role = 'user') {
        const [result] = await db.execute(
            'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
            [username, email, password_hash, role]
        );
        return result.insertId; //Return the ID of the newly created user
    }
    
    static async getALL() {
        const [rows] = await db.execute('SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC');
        return rows;
    }
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows; //Return true if a row was deleted
    }
}

module.exports = User;