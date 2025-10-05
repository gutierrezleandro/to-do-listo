const Task = require('../models/taskModel');

const taskController = {
    getAllTasks: (req, res) => {
        Task.getAll((err, tasks) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(tasks);
        });
    },

    getTaskById: (req, res) => {
        const id = req.params.id;
        Task.getById(id, (err, task) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!task) {
                return res.status(404).json({ error: 'Tarea no encontrada' });
            }
            res.json(task);
        });
    },

    createTask: (req, res) => {
        const { title, description, category } = req.body;
        
        if (!title || title.trim() === '') {
            return res.status(400).json({ error: 'El título es obligatorio' });
        }

        Task.create({ title, description, category }, function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ 
                id: this.lastID,
                message: 'Tarea creada exitosamente' 
            });
        });
    },

    updateTask: (req, res) => {
        const id = req.params.id;
        const { title, description, status, category } = req.body;

        Task.update(id, { title, description, status, category }, function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Tarea no encontrada' });
            }
            res.json({ message: 'Tarea actualizada exitosamente' });
        });
    },

    deleteTask: (req, res) => {
        const id = req.params.id;
        Task.delete(id, function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Tarea no encontrada' });
            }
            res.json({ message: 'Tarea eliminada exitosamente' });
        });
    },

    getTasksByCategory: (req, res) => {
        const category = req.params.category;
        Task.getByCategory(category, (err, tasks) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(tasks);
        });
    }
};

module.exports = taskController;