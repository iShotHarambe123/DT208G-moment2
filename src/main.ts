import { TodoList } from './classes/TodoList.js';
import { Todo } from './interfaces/Todo.js';

// Huvudklass för todo-appen
class TodoApp {
  private todoList: TodoList;
  private editingIndex: number | null = null;

  constructor() {
    this.todoList = new TodoList();
    this.initializeEventListeners();
    this.renderTodos();
    this.updateStats();
  }

  // Sätter upp alla knappar och formulär
  private initializeEventListeners(): void {
    const form = document.getElementById('todo-form') as HTMLFormElement;
    const clearAllBtn = document.getElementById('clear-all-btn') as HTMLButtonElement;
    const sortSelect = document.getElementById('sort-select') as HTMLSelectElement;

    form?.addEventListener('submit', (e) => this.handleFormSubmit(e));
    clearAllBtn?.addEventListener('click', () => this.clearAllTodos());
    sortSelect?.addEventListener('change', () => this.renderTodos());
  }

  // Hanterar när användaren skickar formuläret
  private handleFormSubmit(event: Event): void {
    event.preventDefault();

    const taskInput = document.getElementById('task-input') as HTMLInputElement;
    const prioritySelect = document.getElementById('priority-select') as HTMLSelectElement;
    const errorMsg = document.getElementById('error-message') as HTMLDivElement;

    const task = taskInput.value;
    const priority = parseInt(prioritySelect.value);

    // Ta bort tidigare felmeddelanden
    errorMsg.textContent = '';
    errorMsg.style.display = 'none';

    let success = false;

    if (this.editingIndex !== null) {
      // Redigera befintlig todo
      success = this.todoList.editTodo(this.editingIndex, task, priority);
      if (success) {
        this.cancelEdit();
      }
    } else {
      // Lägg till ny todo
      success = this.todoList.addTodo(task, priority);
    }

    if (success) {
      taskInput.value = '';
      prioritySelect.value = '2';
      this.renderTodos();
      this.updateStats();
    } else {
      this.showError('Något gick fel! Kolla att uppgiften inte är tom och att prioriteten är mellan 1-3.');
    }
  }

  // Visar felmeddelande
  private showError(message: string): void {
    const errorMsg = document.getElementById('error-message') as HTMLDivElement;
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
  }

  // Ritar upp alla todos på sidan
  private renderTodos(): void {
    const todosList = document.getElementById('todos-list') as HTMLDivElement;
    const sortSelect = document.getElementById('sort-select') as HTMLSelectElement;

    let todos = this.todoList.getTodos();

    // Sortera baserat på vad användaren valt
    if (sortSelect.value === 'priority') {
      todos = this.todoList.getTodosSortedByPriority();
    } else if (sortSelect.value === 'date') {
      todos.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    todosList.innerHTML = '';

    if (todos.length === 0) {
      todosList.innerHTML = '<p class="no-todos">Inga uppgifter än. Lägg till din första todo!</p>';
      return;
    }

    todos.forEach((todo, index) => {
      const originalIndex = this.todoList.getTodos().indexOf(todo);
      const todoElement = this.createTodoElement(todo, originalIndex);
      todosList.appendChild(todoElement);
    });
  }

  // Skapar HTML för en todo
  private createTodoElement(todo: Todo, index: number): HTMLDivElement {
    const todoDiv = document.createElement('div');
    todoDiv.className = `todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`;

    const priorityText = this.getPriorityText(todo.priority);
    const createdDate = todo.createdAt.toLocaleDateString('sv-SE');
    const completedDate = todo.completedAt ? todo.completedAt.toLocaleDateString('sv-SE') : '';

    todoDiv.innerHTML = `
      <div class="todo-content">
        <div class="todo-header">
          <span class="todo-task ${todo.completed ? 'completed-task' : ''}">${this.escapeHtml(todo.task)}</span>
          <span class="todo-priority priority-${todo.priority}">${priorityText}</span>
        </div>
        <div class="todo-dates">
          <small>Skapad: ${createdDate}</small>
          ${completedDate ? `<small>Klar: ${completedDate}</small>` : ''}
        </div>
      </div>
      <div class="todo-actions">
        <button class="btn btn-toggle ${todo.completed ? 'btn-incomplete' : 'btn-complete'}" 
                onclick="todoApp.toggleTodo(${index})">
          ${todo.completed ? 'Återställ' : 'Klar'}
        </button>
        <button class="btn btn-edit" onclick="todoApp.editTodo(${index})" 
                ${todo.completed ? 'disabled' : ''}>
          Redigera
        </button>
        <button class="btn btn-delete" onclick="todoApp.removeTodo(${index})">
          Ta bort
        </button>
      </div>
    `;

    return todoDiv;
  }

  // Översätter prioritetsnummer till text
  private getPriorityText(priority: number): string {
    switch (priority) {
      case 1: return 'Hög';
      case 2: return 'Medium';
      case 3: return 'Låg';
      default: return 'Okänd';
    }
  }

  // Gör text säker för HTML
  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Växlar mellan klar/inte klar
  public toggleTodo(index: number): void {
    const todos = this.todoList.getTodos();
    if (todos[index].completed) {
      this.todoList.markTodoIncomplete(index);
    } else {
      this.todoList.markTodoCompleted(index);
    }
    this.renderTodos();
    this.updateStats();
  }

  // Tar bort en todo
  public removeTodo(index: number): void {
    if (confirm('Är du säker på att du vill ta bort denna uppgift?')) {
      this.todoList.removeTodo(index);
      this.renderTodos();
      this.updateStats();
    }
  }

  // Startar redigering av en todo
  public editTodo(index: number): void {
    const todos = this.todoList.getTodos();
    const todo = todos[index];

    const taskInput = document.getElementById('task-input') as HTMLInputElement;
    const prioritySelect = document.getElementById('priority-select') as HTMLSelectElement;
    const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement;
    const cancelBtn = document.getElementById('cancel-btn') as HTMLButtonElement;

    taskInput.value = todo.task;
    prioritySelect.value = todo.priority.toString();
    submitBtn.textContent = 'Uppdatera uppgift';
    cancelBtn.style.display = 'inline-block';

    this.editingIndex = index;
    taskInput.focus();
  }

  // Avbryter redigering
  public cancelEdit(): void {
    const taskInput = document.getElementById('task-input') as HTMLInputElement;
    const prioritySelect = document.getElementById('priority-select') as HTMLSelectElement;
    const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement;
    const cancelBtn = document.getElementById('cancel-btn') as HTMLButtonElement;

    taskInput.value = '';
    prioritySelect.value = '2';
    submitBtn.textContent = 'Lägg till uppgift';
    cancelBtn.style.display = 'none';

    this.editingIndex = null;
  }

  // Rensar alla todos
  private clearAllTodos(): void {
    if (confirm('Är du säker på att du vill ta bort alla uppgifter?')) {
      this.todoList.clearAllTodos();
      this.renderTodos();
      this.updateStats();
    }
  }

  // Uppdaterar statistiken
  private updateStats(): void {
    const stats = this.todoList.getStats();
    const statsElement = document.getElementById('stats');

    if (statsElement) {
      statsElement.innerHTML = `
        <span>Totalt: ${stats.total}</span>
        <span>Klara: ${stats.completed}</span>
        <span>Kvar: ${stats.pending}</span>
      `;
    }
  }
}

// Globala funktioner för att komma åt från HTML
declare global {
  interface Window {
    todoApp: TodoApp;
  }
}

// Startar appen när sidan laddats
document.addEventListener('DOMContentLoaded', () => {
  window.todoApp = new TodoApp();
});