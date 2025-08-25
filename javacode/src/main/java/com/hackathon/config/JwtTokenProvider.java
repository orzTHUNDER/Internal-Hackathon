package com.hackathon.config;

import java.lang.System.Logger;
import java.nio.charset.StandardCharsets;
import java.util.Collection;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import com.hackathon.model.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtTokenProvider {

    private static final String SECRET = "2b44b0b00fd822d8ce753e54dac3dc4e06c2725f7db930f3b9924468b53194dbccdbe23d7baa5ef5fbc414ca4b2e64700bad60c5a7c45eaba56880985582fba4";
    private static final long EXPIRATION_TIME = 18000000;

    byte[] secretBytes = SECRET.getBytes();

    SecretKey key = Keys.hmacShaKeyFor(secretBytes);

    public String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("email", user.getEmail()); // Use email instead of username
        claims.put("role", user.getRole());
        return createToken(claims);
    }

    private String createToken(Map<String, Object> claims) {
        // System.out.println(key);
        return Jwts.builder()
                .setClaims(claims)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                // Option 1: signWith(SecretKey) - default algorithm is HS256

                .signWith(key)
                // Option 2: signWith(SecretKey, SignatureAlgorithm) - specify algorithm
                // .signWith(key, SignatureAlgorithm.HS512)
                .compact();
    }

    public String getEmailFromToken(String token) {
        // Rename to getEmailFromToken
        // System.out.println("Key: " + key);
        // System.out.println("Token: " + token);
        Claims claims = Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
        return claims.get("email").toString(); // Use email instead of username
    }

    public Collection<GrantedAuthority> getAuthoritiesFromToken(String token) {
        // System.out.println("Key: " + key);
        // System.out.println("Token: " + token);
        Claims claims = Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
        String role = (String) claims.get("role");
        role = "ROLE_" + role;
        // You can map the role to authorities based on your implementation
        // System.out.println(Collections.singletonList(new
        // SimpleGrantedAuthority(role)));
        return Collections.singletonList(new SimpleGrantedAuthority(role));
    }

    // Methods to validate and extract claims from token (optional)
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
            return true;
        } catch (JwtException e) {
            return false;
        }
    }
}
