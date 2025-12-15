import {Component} from '@angular/core';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faBolt, faCopyright, faDumbbell, faPersonSwimming, faUserNinja} from '@fortawesome/free-solid-svg-icons';
import {ActivityType} from '../../domain/activity';
import {NgIf} from '@angular/common';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [
    FaIconComponent,
    NgIf
  ],
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  protected readonly faDumbbell = faDumbbell;
  protected readonly faUserNinja = faUserNinja;
  protected readonly faBolt = faBolt;
  protected readonly faPersonSwimming = faPersonSwimming;

  selectedActivity: ActivityType = ActivityType.BOXING;

  select(activityType: ActivityType) {
    this.selectedActivity = activityType;
  }

  protected readonly ActivityType = ActivityType;
  protected readonly faCopyright = faCopyright;
}
