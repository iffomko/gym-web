package org.iffomko.controllers;

import org.iffomko.domain.Coach;
import org.iffomko.repositories.CoachesRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

import static org.iffomko.domain.ControllerNames.COACHES_URL;

/**
 * REST‑контроллер для получения списка тренеров.
 */
@RestController
@RequestMapping(COACHES_URL)
public class CoachesController {
    private final CoachesRepository coachesRepository;

    /**
     * Создаёт контроллер тренеров.
     *
     * @param coachesRepository репозиторий тренеров
     */
    public CoachesController(CoachesRepository coachesRepository) {
        this.coachesRepository = coachesRepository;
    }

    /**
     * Возвращает всех доступных тренеров.
     *
     * @return список тренеров
     */
    @GetMapping
    public List<Coach> loadAll() {
        return coachesRepository.findAll();
    }
}
