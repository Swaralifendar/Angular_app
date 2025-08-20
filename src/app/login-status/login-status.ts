import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login-status.html',
  styleUrls: ['./login-status.css']
})
export class LoginStatus {
   isLoggedIn: boolean = false;  // Change to true if you want to simulate a logged-in user

  //  toggleLogin() {
  //   this.isLoggedIn = !this.isLoggedIn;
  //  }
}
