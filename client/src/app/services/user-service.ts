import { User } from '../domain/user';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userSubscription = new BehaviorSubject<User | undefined>(this.current());

  current() {
    const currentUser = localStorage.getItem('user')
    if (!currentUser) {
      return undefined;
    }
    return <User>JSON.parse(currentUser)
  }

  subscription() {
    return this.userSubscription;
  }

  isAuthed() {
    return !!this.current()
  }

  setClient(client?: User) {
    if (!client) {
      return;
    }
    localStorage.setItem('user', JSON.stringify(client));
    this.userSubscription.next(client);
  }

  logout() {
    localStorage.removeItem('user');
    this.userSubscription.next(undefined);
  }
}
