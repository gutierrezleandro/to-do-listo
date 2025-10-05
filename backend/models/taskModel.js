const db = require('../database/database');

class Task {
    static getAll(callback) {
        const query = 'SELECT * FROM tasks ORDER BY created_at DESC';
        db.all(query, [], callback);
    }

    static getById(id, callback) {
        const query = 'SELECT * FROM tasks WHERE id = ?';
        db.get(query, [id], callback);
    }

    static create(taskData, callback) {
        const { title, description, category = 'general' } = taskData;
        const query = 'INSERT INTO tasks (title, description, category) VALUES (?, ?, ?)';
        db.run(query, [title, description, category], callback);
    }

    static update(id, taskData, callback) {
        const { title, description, status, category } = taskData;
        const query = 'UPDATE tasks SET title = ?, description = ?, status = ?, category = ? WHERE id = ?';
        db.run(query, [title, description, status, category, id], callback);
    }

    static delete(id, callback) {
        const query = 'DELETE FROM tasks WHERE id = ?';
        db.run(query, [id], callback);
    }

    static getByCategory(category, callback) {
        const query = 'SELECT * FROM tasks WHERE category = ? ORDER BY created_at DESC';
        db.all(query, [category], callback);
    }
}

module.exports = Task;