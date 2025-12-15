import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../domain/reservation';

const BASE_URL = '/api/v1/reservations';

@Injectable({
  providedIn: 'root'
})
export class ReservationsService {
  constructor(private http: HttpClient) {
  }

  loadReservations(userPhone: string): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(BASE_URL, {
      params: {
        userPhone: userPhone
      }
    })
  }

  makeReservation(reservation: Reservation): Observable<void> {
    return this.http.post<void>(BASE_URL, reservation)
  }

  cancelReservation(id: number): Observable<void> {
    return this.http.delete<void>(`${BASE_URL}/${id}`)
  }
}
