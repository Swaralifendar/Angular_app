import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { StudentProfile } from './student-profile/student-profile';
import { LoginStatus } from './login-status/login-status';

@Component({
  selector: 'app-root',
  imports: [StudentProfile, LoginStatus],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
