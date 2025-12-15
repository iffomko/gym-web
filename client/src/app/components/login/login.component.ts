import { Component } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../domain/user';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login-form',
  templateUrl: './login.component.html',
  imports: [
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private authService: AuthService, private router: Router,
              private toastrService: ToastrService) {
  }

  login(event: SubmitEvent, loginForm: NgForm) {
    event.preventDefault();
    const phone = loginForm.controls['phone'].value;
    const password = loginForm.controls['password'].value;
    if (this.isInvalidPhoneNumber(phone)) {
      this.toastrService.error('Введите корректный номер телефона')
      return;
    }
    if (this.isInvalidPassword(password)) {
      this.toastrService.error('Введите корректный пароль, который будет 8 или более символов в длину')
      return;
    }
    const user = <User>{
      phone: phone,
      password: password
    }
    this.authService
      .login(user)
      .subscribe(user => {
        this.router.navigate(['/']);
      }, error => {
        if (error) {
          this.toastrService.error(error.error.message)
        }
      });
  }

  private isInvalidPhoneNumber(phone?: string): boolean {
    return !phone || phone.length < 12;
  }

  private isInvalidPassword(password?: string): boolean {
    return !password || password.length < 8;
  }
}
