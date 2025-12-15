import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth-service';
import {User} from '../../domain/user';
import {NgClass, NgIf} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowsUpToLine} from '@fortawesome/free-solid-svg-icons/faArrowsUpToLine';
import {faHouse, faRightFromBracket, faShop, faUser, faUsers} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  imports: [
    RouterLink,
    NgIf,
    FaIconComponent,
    NgClass
  ],
  styleUrls: ['./side-bar.component.css']
})
export class SideBarComponent implements OnInit {
  protected readonly faArrowsUpToLine = faArrowsUpToLine;
  user?: User;
  collapsed = false;
  @Output()
  toggleCollapsedEvent = new EventEmitter<boolean>();

  constructor(private authService: AuthService, private router: Router) {
  }

  ngOnInit(): void {
    this.authService
      .subscription()
      .subscribe(user => this.user = user);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  toggleCollapsed() {
    this.collapsed = !this.collapsed;
    this.toggleCollapsedEvent.emit(this.collapsed);
  }

  protected readonly faUser = faUser;
  protected readonly faHouse = faHouse;
  protected readonly faShop = faShop;
  protected readonly faUsers = faUsers;
  protected readonly faRightFromBracket = faRightFromBracket;
}
