import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
   styleUrls: ['./register.css']
})
export class RegisterComponent {

  user = { name: '', email: '', password: '' };

  constructor(private auth: AuthService) {}

  register() {
    this.auth.register(this.user);
    alert('Registration Successful');
  }
}
