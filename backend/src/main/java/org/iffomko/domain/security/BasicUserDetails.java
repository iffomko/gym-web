package org.iffomko.domain.security;

import org.iffomko.domain.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;
import java.util.stream.Stream;

public class BasicUserDetails implements UserDetails {
    private final String username;
    private final String password;
    private final Collection<BasicGrantedAuthority> basicGrantedAuthorities;

    private BasicUserDetails(String username, String password, Collection<BasicGrantedAuthority> basicGrantedAuthorities) {
        this.username = username;
        this.password = password;
        this.basicGrantedAuthorities = basicGrantedAuthorities;
    }

    public static BasicUserDetails fromUser(User user) {
        Collection<BasicGrantedAuthority> authorities = Collections.emptyList();
        return new BasicUserDetails(user.getPhone(), user.getPassword(), authorities);
    }

    @Override
    public Collection<BasicGrantedAuthority> getAuthorities() {
        return basicGrantedAuthorities;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public String getPassword() {
        return password;
    }
}
