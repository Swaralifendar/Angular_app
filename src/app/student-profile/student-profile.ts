import { Component } from '@angular/core';

@Component({
  selector: 'app-student-profile',
  standalone: true, 
  templateUrl: './student-profile.html',
  styleUrls: ['./student-profile.css']
})
export class StudentProfile {
    name: string = 'Swarali Fendar';
    course: string = 'B.Tech Information Technology';
    marks: number = 92;
}
