package com.siya.jwt;

import java.util.Date;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

@Component
public class JWTTokenGenerator {

    private static final String SECRET =
            "mySuperSecretKeyForJWT12345mySuperSecretKey";

    private static final long EXPIRATION_TIME =
            1000 * 60 * 60 * 5; // 5 hours

    // 🔐 TOKEN GENERATION (LOGIN)
    public String generateToken(Authentication authentication) {

        String email = authentication.getName();

        String roles = authentication.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority) // ROLE_ADMIN
                .collect(Collectors.joining(","));

        return Jwts.builder()
                .setSubject(email)
                .claim("roles", roles)
                .setIssuedAt(new Date())
                .setExpiration(
                    new Date(System.currentTimeMillis() + EXPIRATION_TIME)
                )
                .signWith(SignatureAlgorithm.HS256, SECRET)
                .compact();
    }

    // 🔍 USED BY FILTER
    public String extractEmail(String token) {
        return Jwts.parser()
                .setSigningKey(SECRET)
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }
}
