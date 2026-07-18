// Todo App - Local Storage Functionality

class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.currentSort = 'date';
        this.editingId = null;
        
        this.init();
    }

    init() {
        this.loadTodos();
        this.setupEventListeners();
        this.render();
        console.log('Todo App Initialized');
    }

    // Local Storage Methods
    loadTodos() {
        const stored = localStorage.getItem('todos');
        this.todos = stored ? JSON.parse(stored) : [];
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    // Event Listeners
    setupEventListeners() {
        // Form submission
        document.getElementById('todoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.closest('.filter-btn').classList.add('active');
                this.currentFilter = e.target.closest('.filter-btn').dataset.filter;
                this.render();
            });
        });

        // Sort buttons
        document.getElementById('sortByDate').addEventListener('click', () => {
            this.currentSort = this.currentSort === 'date' ? 'date' : 'date';
            this.sortTodos('date');
            document.getElementById('sortByDate').classList.add('active');
            document.getElementById('sortByPriority').classList.remove('active');
            this.render();
        });

        document.getElementById('sortByPriority').addEventListener('click', () => {
            this.currentSort = this.currentSort === 'priority' ? 'priority' : 'priority';
            this.sortTodos('priority');
            document.getElementById('sortByPriority').classList.add('active');
            document.getElementById('sortByDate').classList.remove('active');
            this.render();
        });

        // Action buttons
        document.getElementById('clearCompletedBtn').addEventListener('click', () => this.clearCompleted());
        document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAll());
        document.getElementById('exportBtn').addEventListener('click', () => this.exportTodos());
    }

    // Add Todo
    addTodo() {
        const input = document.getElementById('todoInput');
        const priority = document.getElementById('prioritySelect').value;
        const dueDate = document.getElementById('dueDateInput').value;
        const text = input.value.trim();

        if (!text) {
            alert('Please enter a task');
            return;
        }

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            priority: priority,
            dueDate: dueDate,
            createdAt: new Date().toISOString()
        };

        this.todos.push(todo);
        this.saveTodos();
        
        // Reset form
        input.value = '';
        document.getElementById('prioritySelect').value = 'medium';
        document.getElementById('dueDateInput').value = '';
        input.focus();

        this.render();
    }

    // Toggle Todo
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    // Delete Todo
    deleteTodo(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.todos = this.todos.filter(t => t.id !== id);
            this.saveTodos();
            this.render();
        }
    }

    // Edit Todo
    editTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            const newText = prompt('Edit task:', todo.text);
            if (newText !== null && newText.trim()) {
                todo.text = newText.trim();
                this.saveTodos();
                this.render();
            }
        }
    }

    // Filter Todos
    getFilteredTodos() {
        let filtered = this.todos;

        switch (this.currentFilter) {
            case 'active':
                filtered = this.todos.filter(t => !t.completed);
                break;
            case 'completed':
                filtered = this.todos.filter(t => t.completed);
                break;
            case 'high':
                filtered = this.todos.filter(t => t.priority === 'high');
                break;
            case 'all':
            default:
                filtered = this.todos;
        }

        return filtered;
    }

    // Sort Todos
    sortTodos(sortBy) {
        const filtered = this.getFilteredTodos();

        if (sortBy === 'date') {
            filtered.sort((a, b) => {
                if (a.dueDate && b.dueDate) {
                    return new Date(a.dueDate) - new Date(b.dueDate);
                }
                return new Date(b.createdAt) - new Date(a.createdAt);
            });
        } else if (sortBy === 'priority') {
            const priorityOrder = { high: 1, medium: 2, low: 3 };
            filtered.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        }

        return filtered;
    }

    // Clear Completed
    clearCompleted() {
        if (confirm('Are you sure you want to clear all completed tasks?')) {
            this.todos = this.todos.filter(t => !t.completed);
            this.saveTodos();
            this.render();
        }
    }

    // Clear All
    clearAll() {
        if (confirm('Are you sure you want to delete ALL tasks? This cannot be undone.')) {
            this.todos = [];
            this.saveTodos();
            this.render();
        }
    }

    // Export Todos
    exportTodos() {
        if (this.todos.length === 0) {
            alert('No tasks to export');
            return;
        }

        const dataStr = JSON.stringify(this.todos, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `todos-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }

    // Format Date
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }

    // Update Stats
    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const pending = total - completed;
        const highPriority = this.todos.filter(t => t.priority === 'high' && !t.completed).length;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('pendingTasks').textContent = pending;
        document.getElementById('highPriorityTasks').textContent = highPriority;
    }

    // Render Todos
    render() {
        const todoList = document.getElementById('todoList');
        const emptyState = document.getElementById('emptyState');
        
        const filtered = this.getFilteredTodos();
        const sorted = this.sortTodos(this.currentSort);
        
        // Filter the sorted array
        const displayed = sorted.filter(t => this.getFilteredTodos().includes(t));

        this.updateStats();

        if (displayed.length === 0) {
            todoList.style.display = 'none';
            emptyState.style.display = 'block';
        } else {
            todoList.style.display = 'flex';
            emptyState.style.display = 'none';
            todoList.innerHTML = displayed.map(todo => this.createTodoElement(todo)).join('');
            this.attachTodoEventListeners();
        }
    }

    // Create Todo Element
    createTodoElement(todo) {
        return `
            <div class="todo-item ${todo.completed ? 'completed' : ''} ${todo.priority}-priority">
                <input 
                    type="checkbox" 
                    class="checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    data-id="${todo.id}"
                >
                <div class="todo-content">
                    <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                    <div class="todo-meta">
                        <span class="priority-badge ${todo.priority}">${todo.priority}</span>
                        ${todo.dueDate ? `
                            <span class="due-date">
                                <i class="fas fa-calendar"></i> ${this.formatDate(todo.dueDate)}
                            </span>
                        ` : ''}
                    </div>
                </div>
                <div class="todo-actions">
                    <button class="todo-btn edit-btn" data-id="${todo.id}" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="todo-btn delete-btn" data-id="${todo.id}" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }

    // Attach Event Listeners to Todo Elements
    attachTodoEventListeners() {
        document.querySelectorAll('.checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.toggleTodo(parseInt(e.target.dataset.id));
            });
        });

        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.editTodo(id);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.deleteTodo(id);
            });
        });
    }

    // Escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
