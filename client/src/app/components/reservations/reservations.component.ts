import {Component, OnInit} from '@angular/core';
import {ReservationsService} from '../../services/reservations-service';
import {Reservation} from '../../domain/reservation';
import {NgForOf, NgIf} from '@angular/common';
import {AuthService} from '../../services/auth-service';
import {User} from '../../domain/user';
import {formatDate} from '../../utils/date-formats';
import {ToastrService} from 'ngx-toastr';

const EMPTY_RESERVATIONS_LIST_MESSAGE = 'OOPS.. Вы еще не забронировали ни одного тренера..';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  imports: [
    NgForOf,
    NgIf
  ],
  styleUrls: ['./reservations.component.css']
})
export class ReservationsComponent implements OnInit {
  protected readonly EMPTY_RESERVATIONS_LIST_MESSAGE = EMPTY_RESERVATIONS_LIST_MESSAGE;

  reservations: Reservation[] = [];
  user?: User;

  constructor(private reservationsService: ReservationsService, private authService: AuthService,
              private toastrService: ToastrService) {
  }

  ngOnInit(): void {
    this.subscribeUserChanges();
    this.user = this.authService.current();
    if (!this.user) {
      return;
    }
    this.loadAllReservations();
  }

  format(datetime?: Date) {
    if (!datetime) {
      return undefined;
    }
    return formatDate(datetime);
  }

  cancelReservation(id: number) {
    this.reservationsService
      .cancelReservation(id)
      .subscribe(() => {
        this.toastrService.success('Бронь была отменена');
        this.loadAllReservations()
      }, error => {
        this.toastrService.error(error.error.message);
      })
  }

  private loadAllReservations() {
    this.reservationsService.loadReservations(this.user!.phone).subscribe(reservations => {
      if (!reservations || reservations.length === 0) {
        this.reservations = [];
        return;
      }
      this.reservations = reservations;
    })
  }

  private subscribeUserChanges() {
    this.authService.subscription().subscribe(user => {
      if (user) {
        this.user = user;
        return;
      }
      this.user = undefined;
    })
  }
}
