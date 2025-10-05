class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.currentStatusFilter = 'all';
        this.API_BASE = '/api';
        
        this.initializeApp();
    }

    initializeApp() {
        this.bindEvents();
        this.loadTasks();
    }

    bindEvents() {
        // Formulario de nueva tarea
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createTask();
        });

        // Formulario de edición
        document.getElementById('editTaskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.updateTask();
        });

        // Filtros
        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.renderTasks();
        });

        document.getElementById('statusFilter').addEventListener('change', (e) => {
            this.currentStatusFilter = e.target.value;
            this.renderTasks();
        });

        // Modal
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelEdit').addEventListener('click', () => {
            this.closeModal();
        });

        // Cerrar modal al hacer click fuera
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') {
                this.closeModal();
            }
        });
    }

    async loadTasks() {
        this.showLoading(true);
        try {
            const response = await fetch(`${this.API_BASE}/tasks`);
            if (!response.ok) throw new Error('Error al cargar tareas');
            
            this.tasks = await response.json();
            this.renderTasks();
        } catch (error) {
            this.showError('Error al cargar las tareas: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    async createTask() {
        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const category = document.getElementById('taskCategory').value;

        if (!title) {
            this.showError('El título es obligatorio');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title,
                    description,
                    category
                })
            });

            if (!response.ok) throw new Error('Error al crear tarea');

            // Limpiar formulario
            document.getElementById('taskForm').reset();
            
            // Recargar tareas
            await this.loadTasks();
            
            this.showSuccess('Tarea creada exitosamente');
        } catch (error) {
            this.showError('Error al crear la tarea: ' + error.message);
        }
    }

    async updateTask() {
        const id = document.getElementById('editTaskId').value;
        const title = document.getElementById('editTaskTitle').value.trim();
        const description = document.getElementById('editTaskDescription').value.trim();
        const category = document.getElementById('editTaskCategory').value;
        const status = document.getElementById('editTaskStatus').value;

        if (!title) {
            this.showError('El título es obligatorio');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE}/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title,
                    description,
                    category,
                    status
                })
            });

            if (!response.ok) throw new Error('Error al actualizar tarea');

            this.closeModal();
            await this.loadTasks();
            
            this.showSuccess('Tarea actualizada exitosamente');
        } catch (error) {
            this.showError('Error al actualizar la tarea: ' + error.message);
        }
    }

    async deleteTask(id) {
        if (!confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE}/tasks/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('Error al eliminar tarea');

            await this.loadTasks();
            this.showSuccess('Tarea eliminada exitosamente');
        } catch (error) {
            this.showError('Error al eliminar la tarea: ' + error.message);
        }
    }

    async toggleTaskStatus(id, currentStatus) {
        const newStatus = currentStatus === 'completada' ? 'pendiente' : 'completada';
        
        try {
            const task = this.tasks.find(t => t.id === id);
            const response = await fetch(`${this.API_BASE}/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: task.title,
                    description: task.description,
                    category: task.category,
                    status: newStatus
                })
            });

            if (!response.ok) throw new Error('Error al actualizar estado');

            await this.loadTasks();
        } catch (error) {
            this.showError('Error al cambiar el estado: ' + error.message);
        }
    }

    openEditModal(task) {
        document.getElementById('editTaskId').value = task.id;
        document.getElementById('editTaskTitle').value = task.title;
        document.getElementById('editTaskDescription').value = task.description || '';
        document.getElementById('editTaskCategory').value = task.category;
        document.getElementById('editTaskStatus').value = task.status;
        
        document.getElementById('editModal').style.display = 'flex';
    }

    closeModal() {
        document.getElementById('editModal').style.display = 'none';
    }

    renderTasks() {
        const tasksList = document.getElementById('tasksList');
        const emptyState = document.getElementById('emptyState');
        
        // Filtrar tareas
        let filteredTasks = this.tasks;
        
        if (this.currentFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => task.category === this.currentFilter);
        }
        
        if (this.currentStatusFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => task.status === this.currentStatusFilter);
        }

        // Mostrar/ocultar estado vacío
        if (filteredTasks.length === 0) {
            tasksList.classList.add('hidden');
            emptyState.classList.remove('hidden');
        } else {
            tasksList.classList.remove('hidden');
            emptyState.classList.add('hidden');
            
            // Renderizar tareas
            tasksList.innerHTML = filteredTasks.map(task => this.renderTask(task)).join('');
        }

        // Actualizar estadísticas
        this.updateStats();
    }

    renderTask(task) {
        const createdDate = new Date(task.created_at).toLocaleDateString('es-ES');
        const statusIcon = task.status === 'completada' ? 'fa-check-circle' : 'fa-circle';
        const statusClass = task.status === 'completada' ? 'completed' : '';

        return `
            <div class="task-item ${statusClass}" data-task-id="${task.id}">
                <div class="task-content">
                    <div class="task-title">${this.escapeHtml(task.title)}</div>
                    ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
                    <div class="task-meta">
                        <span class="task-category">${this.getCategoryLabel(task.category)}</span>
                        <span><i class="far fa-calendar"></i> ${createdDate}</span>
                        <span><i class="fas ${statusIcon}"></i> ${this.getStatusLabel(task.status)}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn btn-success btn-sm" onclick="app.toggleTaskStatus(${task.id}, '${task.status}')">
                        <i class="fas ${task.status === 'completada' ? 'fa-undo' : 'fa-check'}"></i>
                        ${task.status === 'completada' ? 'Reabrir' : 'Completar'}
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.openEditModal(${this.escapeHtml(JSON.stringify(task))})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="app.deleteTask(${task.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        `;
    }

    updateStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.status === 'completada').length;

        document.getElementById('totalTasks').textContent = `Total: ${totalTasks}`;
        document.getElementById('completedTasks').textContent = `Completadas: ${completedTasks}`;
    }

    getCategoryLabel(category) {
        const categories = {
            'general': 'General',
            'trabajo': 'Trabajo',
            'personal': 'Personal',
            'estudio': 'Estudio',
            'hogar': 'Hogar'
        };
        return categories[category] || category;
    }

    getStatusLabel(status) {
        const statuses = {
            'pendiente': 'Pendiente',
            'completada': 'Completada'
        };
        return statuses[status] || status;
    }

    escapeHtml(unsafe) {
        if (typeof unsafe !== 'string') return unsafe;
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    showLoading(show) {
        document.getElementById('loading').classList.toggle('hidden', !show);
    }

    showError(message) {
        alert('Error: ' + message);
    }

    showSuccess(message) {
        // En una versión futura podríamos implementar notificaciones bonitas
        console.log('Éxito: ' + message);
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TodoApp();
});