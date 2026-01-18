import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
   styleUrls: ['./login.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private auth: AuthService) {}

  login() {
    const user = this.auth.login(this.email, this.password);
    if (user) {
      alert('Login Successful');
    } else {
      alert('Invalid Credentials');
    }
  }
}

