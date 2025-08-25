// package com.hackathon.config;

// import java.io.IOException;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.stereotype.Component;
// import org.springframework.web.filter.OncePerRequestFilter;

// import com.hackathon.service.UserService;

// import io.micrometer.common.util.StringUtils;
// import jakarta.servlet.FilterChain;
// import jakarta.servlet.ServletException;
// import jakarta.servlet.http.HttpServletRequest;
// import jakarta.servlet.http.HttpServletResponse;
// import lombok.RequiredArgsConstructor;

// @Component
// @RequiredArgsConstructor
// public class JwtAuthenticationFilter extends OncePerRequestFilter {

// private final JWTService jwtService;

// private final UserService userService;

// @Override
// protected void doFilterInternal(HttpServletRequest request,
// HttpServletResponse response, FilterChain filterChain)
// throws ServletException, IOException {

// // TODO Auto-generated method stub
// final String authHeader = request.getHeader("Authorization");
// final String jwt;

// final String userEmail;

// if (StringUtils.isEmpty(authHeader)
// || !org.apache.commons.lang3.StringUtils.startsWith(authHeader, "Bearer ")) {
// filterChain.doFilter(request, response);
// return;
// }
// jwt = authHeader.substring(7);
// userEmail = jwtService.extractUserName(jwt);

// if (StringUtils.isNotEmpty(userEmail) &&
// SecurityContextHolder.getContext().getAuthentication() == null) {
// UserDetails userDetails =
// userService.userDetailService().loadUserByUsername(userEmail);
// }
// }

// }
