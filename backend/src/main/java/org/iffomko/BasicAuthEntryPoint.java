package org.iffomko;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.www.BasicAuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.Writer;

/**
 * Точка входа для HTTP Basic‑аутентификации.
 * <p>
 * Формирует ответ при отсутствии/некорректности учетных данных.
 */
@Component
public class BasicAuthEntryPoint extends BasicAuthenticationEntryPoint {
    /**
     * Имя заголовка, используемого для указания параметров Basic‑аутентификации.
     */
    private static final String WWW_AUTHENTICATE_HEADER = "WWW-Authenticate";

    /**
     * Описание realm, отображаемое клиенту при ошибке аутентификации.
     */
    private static final String REALM_NAME = "XFitness bad authentication";

    /**
     * Формирует ответ для неаутентифицированного запроса.
     *
     * @param request       HTTP‑запрос
     * @param response      HTTP‑ответ
     * @param authException причина ошибки аутентификации
     * @throws IOException при ошибках записи в поток ответа
     */
    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response,
                         AuthenticationException authException) throws IOException {
        if (isBadRequest(response)) {
            // toDo: написать отдельный фильтр для "плохих запросов"
            return;
        }
        response.setHeader(WWW_AUTHENTICATE_HEADER, "Basic realm \"%s\"".formatted(getRealmName()));
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        Writer writer = response.getWriter();
        writer.append(authException.getMessage());
    }

    /**
     * Инициализирует bean, устанавливая имя realm.
     */
    @Override
    public void afterPropertiesSet() {
        setRealmName(REALM_NAME);
        super.afterPropertiesSet();
    }

    /**
     * Проверяет, относится ли текущий код ответа к «плохим запросам»
     * или серверным ошибкам.
     *
     * @param response HTTP‑ответ
     * @return {@code true}, если статус 400 или 5xx
     */
    private boolean isBadRequest(HttpServletResponse response) {
        int statusCode = response.getStatus();
        return statusCode == HttpStatus.BAD_REQUEST.value() || statusCode >= HttpStatus.INTERNAL_SERVER_ERROR.value();
    }
}
