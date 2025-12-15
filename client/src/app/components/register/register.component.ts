import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { User } from '../../domain/user';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register-form',
  templateUrl: './register.component.html',
  imports: [
    RouterLink,
    FormsModule
  ],
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  constructor(private authService: AuthService, private router: Router,
              private toastrService: ToastrService) {
  }

  register(event: SubmitEvent, registerForm: NgForm) {
    event.preventDefault();
    const firstName = registerForm.controls['firstName'].value;
    const lastName = registerForm.controls['lastName'].value;
    const phone = registerForm.controls['phone'].value;
    const password = registerForm.controls['password'].value;
    if (!firstName || firstName.length < 3) {
      this.toastrService.error('Введите корректное имя');
      return;
    }
    if (!lastName || lastName.length < 3) {
      this.toastrService.error('Введите корректную фамилию');
      return;
    }
    if (this.isInvalidPhoneNumber(phone)) {
      this.toastrService.error('Введите корректный номер телефона');
      return;
    }
    if (this.isInvalidPassword(password)) {
      this.toastrService.error('Введите корректный пароль, который будет 8 или более символов в длину');
      return;
    }
    this.authService
      .register(<User>{id: 0, firstName, lastName, phone, password})
      .subscribe(user => {
        this.router.navigate(['/'])
      }, error => {
        if (error) {
          this.toastrService.error(error.error.message);
        }
      })
  }

  private isInvalidPhoneNumber(phone?: string): boolean {
    return !phone || phone.length < 12;
  }

  private isInvalidPassword(password?: string): boolean {
    return !password || password.length < 8;
  }
}
