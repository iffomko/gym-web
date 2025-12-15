import {Component, OnInit} from '@angular/core';
import {CoachesService} from '../../services/coaches-service';
import {Coach} from '../../domain/coach';
import {NgForOf, NgIf} from '@angular/common';
import {FormsModule, NgForm} from '@angular/forms';
import {defaultReservation} from '../../domain/reservation';
import {AuthService} from '../../services/auth-service';
import {ReservationsService} from '../../services/reservations-service';
import {ToastNoAnimationModule, ToastrModule, ToastrService} from 'ngx-toastr';

@Component({
  selector: 'app-coaches',
  templateUrl: './coaches.component.html',
  imports: [
    NgForOf,
    FormsModule,
    NgIf
  ],
  styleUrls: ['./coaches.component.css']
})
export class CoachesComponent implements OnInit {
  coaches: Coach[] = [];

  constructor(private coachesService: CoachesService,
              private reservationsService: ReservationsService,
              private authService: AuthService,
              private toastrService: ToastrService) {
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.coachesService
        .loadCoaches()
        .subscribe(coaches => this.coaches = coaches);
    })
  }

  makeReservation(event: any, coach: Coach, reservationForm: NgForm) {
    event.preventDefault();
    if (!reservationForm.controls['reservation-date'] || !reservationForm.controls['reservation-date'].value) {
      this.toastrService.error('Введите корректную дату');
      return;
    }
    const millis = Date.parse(reservationForm.controls['reservation-date'].value);
    const reservationDate = new Date(millis);
    const currentDate = new Date();
    if (currentDate.getTime() > reservationDate.getTime()) {
      this.toastrService.error('Введите корректную дату');
      return;
    }
    const reservation = defaultReservation(coach, this.authService.current()!.id);
    reservation.reservationDate = reservationDate;
    this.reservationsService
      .makeReservation(reservation)
      .subscribe(() => {
        this.toastrService.success('Успешно! Брони можете посмотреть на отдельной странице');
      }, error => {
        if (error) {
          this.toastrService.error(error.error.message);
        }
      });
  }

  getActivityName(activityType: string) {
    switch (activityType) {
      case 'BOXING':
        return 'Бокс';
      case 'GYM':
        return 'Тренажерный зал';
      case 'DANCING':
        return 'Танцы';
      case 'SWIMMING_POOL':
        return 'Бассейн';
    }
    return "";
  }
}
