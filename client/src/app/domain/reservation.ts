import { Coach } from './coach';

export interface Reservation {
  id: number;
  coach: Coach;
  userId: number;
  reservationDate?: Date;
}

export const defaultReservation = (coach: Coach, userId: number): Reservation => ({
  id: 0,
  coach: coach,
  userId: userId
})
