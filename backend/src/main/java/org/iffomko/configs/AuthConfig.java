package org.iffomko.configs;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;

import static org.iffomko.domain.ControllerNames.*;

/**
 * Основная конфигурация Spring Security для приложения.
 */
@Configuration
@EnableWebSecurity
public class AuthConfig {
    private final AuthenticationEntryPoint entryPoint;
    private final PasswordEncoder passwordEncoder;
    private final UserDetailsService userDetailsService;

    /**
     * Создаёт конфигурацию безопасности.
     *
     * @param entryPoint         точка входа для Basic‑аутентификации
     * @param passwordEncoder    шифровщик паролей
     * @param userDetailsService сервис загрузки пользователей
     */
    public AuthConfig(AuthenticationEntryPoint entryPoint,
                      PasswordEncoder passwordEncoder,
                      UserDetailsService userDetailsService) {
        this.entryPoint = entryPoint;
        this.passwordEncoder = passwordEncoder;
        this.userDetailsService = userDetailsService;
    }

    /**
     * Настраивает менеджер аутентификации с использованием
     * {@link UserDetailsService} и {@link PasswordEncoder}.
     *
     * @param authBuilder билдер менеджера аутентификации
     * @throws Exception при ошибках конфигурации
     */
    @Autowired
    public void configureGlobal(AuthenticationManagerBuilder authBuilder) throws Exception {
        authBuilder.userDetailsService(userDetailsService)
                .passwordEncoder(passwordEncoder);
    }

    /**
     * Определяет цепочку фильтров безопасности и правила доступа к ресурсам.
     *
     * @param http объект конфигурации HTTP‑безопасности
     * @return сконфигурированная цепочка фильтров
     * @throws Exception при ошибках конфигурации
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.authorizeHttpRequests(registry -> registry
                .requestMatchers(REGISTRATION_URL).permitAll()
                .requestMatchers(LOGIN_URL).permitAll()
                .requestMatchers(MONITORING_URL).permitAll()
                .anyRequest().authenticated());
        http.csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults());
        http.httpBasic(configure -> configure.authenticationEntryPoint(entryPoint));
        return http.build();
    }
}
