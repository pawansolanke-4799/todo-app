import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  newTaskTitle: string = '';

  tasks: Task[] = [
    // { id: 1, title: 'Learn Angular', completed: false },
    // { id: 2, title: 'Build a To-Do App', completed: false },
    // { id: 3, title: 'Master TypeScript', completed: false }
  ];

  addTask() {
    if (this.newTaskTitle.trim() === '') return;
    this.tasks.push({
      id: Date.now(),
      title: this.newTaskTitle.trim(),
      completed: false
    });
    this.newTaskTitle = '';
  }

  toggleTask(task: Task) {
    task.completed = !task.completed;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  get remainingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }
}

/*
interface Task — This is a TypeScript interface. It defines the shape of your data. Every task must have an id, title, and completed property. This is like a contract that prevents bugs.

[(ngModel)] — This is two-way data binding. When you type in the input box, newTaskTitle updates automatically. When you call addTask() and set newTaskTitle = '' the input box clears automatically. Data flows both ways.

*ngFor="let task of tasks" — This loops through your tasks array and creates one <li> element for each task. Whenever the array changes Angular automatically updates the DOM.

*ngIf="tasks.length === 0" — This shows the empty message only when there are no tasks. Angular adds or removes the element from the DOM based on the condition.

[class.completed]="task.completed" — This is class binding. It adds the completed CSS class only when task.completed is true, which triggers the strikethrough style.

(click)="deleteTask(task.id)" — This is event binding. It calls your function when the button is clicked.
*/