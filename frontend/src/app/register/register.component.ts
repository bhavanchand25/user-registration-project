import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: any = {};

  onSubmit() {
    console.log('Form submitted ✅', this.user);
    alert('Registration submitted (frontend)!');
    // Later we’ll connect this to AuthService
  }
}
