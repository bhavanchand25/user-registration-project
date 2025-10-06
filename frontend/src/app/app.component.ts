import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';   // ✅ add this
import { RegisterComponent } from './register/register.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, RegisterComponent],   // ✅ include RouterModule here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontend';
}
