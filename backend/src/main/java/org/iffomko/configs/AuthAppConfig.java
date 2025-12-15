package org.iffomko.configs;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/**
 * Конфигурация параметров аутентификации, считываемых из application.properties.
 * <p>
 * Префикс свойств: {@code gym.auth}.
 */
@Configuration
@ConfigurationProperties(prefix = "gym.auth")
public class AuthAppConfig {
    /**
     * «Сила» шифрования пароля (work factor) для {@link org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder}.
     */
    private int strength;

    /**
     * Возвращает силу шифрования пароля.
     *
     * @return значение work factor
     */
    public int getStrength() {
        return strength;
    }

    /**
     * Устанавливает силу шифрования пароля.
     *
     * @param strength значение work factor
     */
    public void setStrength(int strength) {
        this.strength = strength;
    }
}
