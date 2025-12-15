package org.iffomko.controllers;

import org.iffomko.domain.Reservation;
import org.iffomko.services.ReservationService;
import org.iffomko.services.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.iffomko.domain.ControllerNames.RESERVATION_URL;

@RestController
@RequestMapping(RESERVATION_URL)
public class ReservationController {
    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    @PostMapping
    public void makeReservation(@RequestBody Reservation reservation) {
        reservationService.save(reservation);
    }

    @GetMapping
    public List<Reservation> loadReservations(@RequestParam("userPhone") String phone) {
        return reservationService.byUserPhone(phone);
    }

    @DeleteMapping("/{id}")
    public void deleteReservation(@PathVariable("id") int id) {
        reservationService.delete(id);
    }
}
