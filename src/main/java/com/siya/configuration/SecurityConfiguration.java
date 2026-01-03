package com.siya.configuration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.siya.jwt.JWTRequestValidator;

@Configuration
public class SecurityConfiguration {

    @Autowired
    private JWTRequestValidator jwtRequestValidator;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
            .cors().and()
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s ->
                s.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .authorizeHttpRequests(auth -> auth

                // Allow OPTIONS requests for CORS
                .requestMatchers(org.springframework.http.HttpMethod.OPTIONS, "/**").permitAll()

                // 🌍 PUBLIC
                .requestMatchers(
                    "/api/v2/admin/login",
                    "/api/v2/user/login",
                    "/api/v2/user/register",
                    "/api/v1/categories/get/all/**",
                    "/api/v1/brands/get/all/**",
                    "/api/v1/types/get/all/**",
                    "/api/v1/vehicles/get/all/**",
                    "/api/v1/vehicles/filter",
                    "/uploads/**"
                ).permitAll()

                // 🔐 ADMIN
                .requestMatchers(
                    "/api/v1/vehicles/add",
                    "/api/v1/vehicles/update/**",
                    "/api/v1/vehicles/delete/**",
                    "/api/v2/admin/**"
                ).hasRole("ADMIN")

                // 👤 USER
                .requestMatchers(
                    "/api/v2/user/**",
                    "/api/v1/purchases/**"
                ).hasRole("USER")

                // Everything else requires auth
                .anyRequest().authenticated()
            );

        http.addFilterBefore(
            jwtRequestValidator,
            UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
