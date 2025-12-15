package org.iffomko.controllers;

import org.iffomko.domain.Coach;
import org.iffomko.repositories.CoachesRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

import static org.iffomko.domain.ControllerNames.COACHES_URL;

@RestController
@RequestMapping(COACHES_URL)
public class CoachesController {
    private final CoachesRepository coachesRepository;

    public CoachesController(CoachesRepository coachesRepository) {
        this.coachesRepository = coachesRepository;
    }

    @GetMapping
    public List<Coach> loadAll() {
        return coachesRepository.findAll();
    }
}
