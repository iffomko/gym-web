package org.iffomko;

import org.iffomko.domain.security.BasicUserDetails;
import org.iffomko.services.UserService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ResourceBundle;

/**
 * Реализация {@link UserDetailsService}, загружающая пользователя по номеру телефона.
 */
@Service
public class BasicUserDetailsService implements UserDetailsService {

    /**
     * Ключ сообщения об отсутствии пользователя.
     */
    private static final String USER_NOT_FOUND_MESSAGE = "auth.basic.user-not-found";

    /**
     * Представление пустого телефона в сообщениях об ошибках.
     */
    private static final String EMPTY_PHONE_PRETTY_PRINT = "(empty phone)";

    private static final ResourceBundle resourceBundle = ResourceBundle.getBundle("messages");

    private final UserService userService;

    /**
     * Создаёт сервис загрузки пользователей.
     *
     * @param userService сервис работы с пользователями
     */
    public BasicUserDetailsService(UserService userService) {
        this.userService = userService;
    }

    /**
     * Загружает пользователя по номеру телефона.
     *
     * @param phone номер телефона
     * @return детали пользователя для Spring Security
     * @throws UsernameNotFoundException если пользователь не найден
     */
    @Override
    public UserDetails loadUserByUsername(String phone) throws UsernameNotFoundException {
        return userService.byPhone(phone)
                .map(BasicUserDetails::fromUser)
                .orElseThrow(() -> new UsernameNotFoundException(
                        getMessage(USER_NOT_FOUND_MESSAGE, getPrettyPhone(phone))));
    }

    /**
     * Возвращает локализованное сообщение по ключу.
     *
     * @param key  ключ сообщения
     * @param args аргументы форматирования
     * @return локализованное сообщение
     */
    private String getMessage(String key, Object... args) {
        String messagePattern = resourceBundle.getString(key);
        return args == null ? messagePattern : String.format(messagePattern, args);
    }

    /**
     * Возвращает «красивое» строковое представление телефона
     * для вывода в сообщениях об ошибках.
     *
     * @param phone номер телефона
     * @return телефон или плейсхолдер для пустого значения
     */
    private String getPrettyPhone(String phone) {
        return phone == null || phone.isBlank() || phone.isEmpty() ? EMPTY_PHONE_PRETTY_PRINT : phone;
    }
}
