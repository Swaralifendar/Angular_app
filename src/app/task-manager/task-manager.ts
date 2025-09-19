import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-manager',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-manager.html',
  styleUrls: ['./task-manager.css']
})
export class TaskManager {
    tasks = [
    { title: 'Finish Angular Assignment', completed: true },
    { title: 'Review Project Report', completed: false },
    { title: 'Prepare for Exam', completed: true },
    { title: 'Update Resume', completed: false }
  ];
}
