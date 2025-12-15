package org.iffomko.controllers;

import org.iffomko.domain.User;
import org.iffomko.services.UserService;
import org.springframework.web.bind.annotation.*;

import static org.iffomko.domain.ControllerNames.BASE_URL;
import static org.iffomko.domain.ControllerNames.*;

/**
 * REST‑контроллер для операций регистрации и аутентификации пользователей.
 */
@RestController
@RequestMapping(BASE_URL + USERS_URI_PART)
public class UsersController {
    private final UserService userService;

    /**
     * Создаёт контроллер пользователей.
     *
     * @param userService сервис работы с пользователями
     */
    public UsersController(UserService userService) {
        this.userService = userService;
    }

    /**
     * Выполняет вход пользователя по номеру телефона и паролю.
     *
     * @param user объект с номером телефона и паролем
     * @return найденный и успешно аутентифицированный пользователь
     */
    @PostMapping(LOGIN_URI_PART)
    public User login(@RequestBody User user) {
        return userService.login(user);
    }

    /**
     * Регистрирует нового пользователя.
     *
     * @param user данные пользователя для регистрации
     * @return сохранённый пользователь
     */
    @PostMapping(REGISTRATION_URI_PART)
    public User register(@RequestBody User user) {
        return userService.register(user);
    }
}
