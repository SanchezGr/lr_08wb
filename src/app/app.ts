import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
  editing: boolean;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newTask = '';
  filter = 'all';

  tasks: TodoItem[] = [
    { id: 1, title: 'Опанувати Angular', completed: false, editing: false },
    { id: 2, title: 'Опанувати TypeScript', completed: false, editing: false },
    { id: 3, title: 'Опанувати Git та GitHub', completed: true, editing: false }
  ];

  get filteredTasks(): TodoItem[] {
    if (this.filter === 'active') {
      return this.tasks.filter(task => !task.completed);
    }

    if (this.filter === 'completed') {
      return this.tasks.filter(task => task.completed);
    }

    return this.tasks;
  }

  get activeCount(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  addTask(): void {
    const title = this.newTask.trim();

    if (!title) {
      return;
    }

    this.tasks.push({
      id: Date.now(),
      title: title,
      completed: false,
      editing: false
    });

    this.newTask = '';
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  editTask(task: TodoItem): void {
    task.editing = true;
  }

  saveTask(task: TodoItem): void {
    task.title = task.title.trim();

    if (!task.title) {
      this.deleteTask(task.id);
      return;
    }

    task.editing = false;
  }

  setFilter(value: string): void {
    this.filter = value;
  }
}