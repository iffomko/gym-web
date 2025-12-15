package org.iffomko.controllers;

import org.iffomko.domain.Reservation;
import org.iffomko.services.ReservationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.iffomko.domain.ControllerNames.RESERVATION_URL;

/**
 * REST‑контроллер для управления бронированиями.
 */
@RestController
@RequestMapping(RESERVATION_URL)
public class ReservationController {
    private final ReservationService reservationService;

    /**
     * Создаёт контроллер бронирований.
     *
     * @param reservationService сервис бронирований
     */
    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    /**
     * Создаёт новое бронирование.
     *
     * @param reservation данные брони
     */
    @PostMapping
    public void makeReservation(@RequestBody Reservation reservation) {
        reservationService.save(reservation);
    }

    /**
     * Возвращает все бронирования пользователя по номеру телефона.
     *
     * @param phone номер телефона пользователя
     * @return список бронирований
     */
    @GetMapping
    public List<Reservation> loadReservations(@RequestParam("userPhone") String phone) {
        return reservationService.byUserPhone(phone);
    }

    /**
     * Удаляет бронирование по идентификатору.
     *
     * @param id идентификатор бронирования
     */
    @DeleteMapping("/{id}")
    public void deleteReservation(@PathVariable("id") int id) {
        reservationService.delete(id);
    }
}
