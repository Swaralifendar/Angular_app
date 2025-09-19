import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { StudentProfile } from './student-profile/student-profile';
import { LoginStatus } from './login-status/login-status';
import { ProductList } from './product-list/product-list';
import { TaskManager } from './task-manager/task-manager';
import { HighlightTextDirective } from './highlight-text';


@Component({
  selector: 'app-root',
  imports: [StudentProfile, LoginStatus, ProductList, TaskManager, HighlightTextDirective],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
