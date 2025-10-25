import { Todo } from '../interfaces/Todo.js';

// Klass som hanterar en lista med todos
export class TodoList {
  private todos: Todo[] = [];
  private readonly STORAGE_KEY = 'todoList';

  // Startar klassen och laddar sparade todos
  constructor() {
    this.loadFromLocalStorage();
  }

  // Lägger till en ny todo
  addTodo(task: string, priority: number): boolean {
    // Kolla att uppgiften inte är tom
    if (!task || task.trim().length === 0) {
      return false;
    }

    // Kolla att prioriteten är mellan 1-3
    if (!Number.isInteger(priority) || priority < 1 || priority > 3) {
      return false;
    }

    const newTodo: Todo = {
      task: task.trim(),
      completed: false,
      priority: priority,
      createdAt: new Date()
    };

    this.todos.push(newTodo);
    this.saveToLocalStorage();
    return true;
  }

  // Markerar en todo som klar
  markTodoCompleted(todoIndex: number): void {
    if (todoIndex >= 0 && todoIndex < this.todos.length) {
      this.todos[todoIndex].completed = true;
      this.todos[todoIndex].completedAt = new Date();
      this.saveToLocalStorage();
    }
  }

  // Markerar en todo som inte klar
  markTodoIncomplete(todoIndex: number): void {
    if (todoIndex >= 0 && todoIndex < this.todos.length) {
      this.todos[todoIndex].completed = false;
      this.todos[todoIndex].completedAt = undefined;
      this.saveToLocalStorage();
    }
  }

  // Tar bort en todo
  removeTodo(todoIndex: number): void {
    if (todoIndex >= 0 && todoIndex < this.todos.length) {
      this.todos.splice(todoIndex, 1);
      this.saveToLocalStorage();
    }
  }

  // Redigerar en befintlig todo
  editTodo(todoIndex: number, newTask: string, newPriority: number): boolean {
    if (todoIndex < 0 || todoIndex >= this.todos.length) {
      return false;
    }

    if (!newTask || newTask.trim().length === 0) {
      return false;
    }

    if (!Number.isInteger(newPriority) || newPriority < 1 || newPriority > 3) {
      return false;
    }

    this.todos[todoIndex].task = newTask.trim();
    this.todos[todoIndex].priority = newPriority;
    this.saveToLocalStorage();
    return true;
  }

  // Hämtar alla todos
  getTodos(): Todo[] {
    return [...this.todos]; // Skickar en kopia så originalet inte ändras
  }

  // Hämtar todos sorterade efter prioritet
  getTodosSortedByPriority(): Todo[] {
    return [...this.todos].sort((a, b) => a.priority - b.priority);
  }

  // Sparar todos till LocalStorage
  saveToLocalStorage(): void {
    try {
      const todosJson = JSON.stringify(this.todos);
      localStorage.setItem(this.STORAGE_KEY, todosJson);
    } catch (error) {
      console.error('Kunde inte spara todos:', error);
    }
  }

  // Laddar todos från LocalStorage
  loadFromLocalStorage(): void {
    try {
      const todosJson = localStorage.getItem(this.STORAGE_KEY);
      if (todosJson) {
        const parsedTodos = JSON.parse(todosJson);
        // Gör om datum-strängar till riktiga datum
        this.todos = parsedTodos.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          completedAt: todo.completedAt ? new Date(todo.completedAt) : undefined
        }));
      }
    } catch (error) {
      console.error('Kunde inte ladda todos:', error);
      this.todos = [];
    }
  }

  // Rensar alla todos
  clearAllTodos(): void {
    this.todos = [];
    this.saveToLocalStorage();
  }

  // Hämtar statistik om todos
  getStats(): { total: number; completed: number; pending: number } {
    const total = this.todos.length;
    const completed = this.todos.filter(todo => todo.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
  }
}