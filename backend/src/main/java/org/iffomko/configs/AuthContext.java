package org.iffomko.configs;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

/**
 * Java‑конфигурация контекста безопасности приложения.
 */
@Configuration
public class AuthContext {
    private final AuthAppConfig appConfig;

    /**
     * Создаёт конфигурацию контекста аутентификации.
     *
     * @param appConfig конфигурация параметров аутентификации
     */
    public AuthContext(AuthAppConfig appConfig) {
        this.appConfig = appConfig;
    }

    /**
     * Бин шифровщика паролей, основанный на BCrypt.
     *
     * @return реализaция {@link PasswordEncoder}
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(appConfig.getStrength());
    }
}
