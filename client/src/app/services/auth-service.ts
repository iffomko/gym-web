import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../domain/user';
import { UserService } from './user-service';
import { map } from 'rxjs';

const BASE_URL = "/api/v1/users"

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient,
              private userService: UserService) {
  }

  login(user: User) {
    return this.http.post<User>(`${BASE_URL}/login`, user)
      .pipe(map(authedUser => {
        authedUser.password = user.password;
        this.userService.setClient(authedUser)
        return authedUser;
      }));
  }

  register(user: User) {
    return this.http.post<User>(`${BASE_URL}/registration`, user)
      .pipe(map(authedUser => {
        authedUser.password = user.password;
        this.userService.setClient(authedUser)
        return authedUser;
      }));
  }

  current() {
    return this.userService.current();
  }

  subscription() {
    return this.userService.subscription();
  }

  logout() {
    this.userService.logout();
  }
}
