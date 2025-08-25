package com.hackathon.config;

import java.util.Collection;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import io.jsonwebtoken.io.IOException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class JwtTokenFilter extends OncePerRequestFilter {

    private final JwtTokenProvider jwtTokenProvider;

    public JwtTokenFilter(JwtTokenProvider jwtTokenProvider) {
        this.jwtTokenProvider = jwtTokenProvider;
    }

    private boolean isPublicResource(String path) {
        // Check for allowed extensions
        return path.endsWith(".html") || path.endsWith(".css") || path.endsWith(".js") || path.endsWith(".ico")
                || path.endsWith(".json") || path.endsWith(".png") || path.endsWith(".map") || path.endsWith(".jpg")
                || path.endsWith(".jpeg") || path.endsWith(".svg");
    }

    private boolean isReactPage(String path) {
        return "/Home".equals(path) || "/About".equals(path) || "/FAQ".equals(path) || "/Rules".equals(path)
                || "/Judges".equals(path) || "/Signup".equals(path) || "/Login".equals(path)
                || "/ApplyNow".equals(path)
                || "/IdeaSubmission".equals(path) || "/PanelistDashboard".equals(path)
                || "/JudgeDashboard".equals(path)
                || "/JudgePage".equals(path) || "/results".equals(path)
                || "/AdminDashboard".equals(path)
                || "/ForgotPassword".equals(path)
                || "/results.".equals(path)
                || "/Deadlines".equals(path)
                || "/ReviewPanelists".equals(path)
                || "/ReviewJudges".equals(path)
                || "/Timeline".equals(path);
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException, java.io.IOException {

        String path = request.getRequestURI();
        // System.out.println("PATH :" + path);
        if ("/signup".equals(path) || "/login".equals(path) || "/apply".equals(path)
                || path.startsWith("/forgotPassword/") || path.startsWith("/checkPassword")
                || "/changePassword".equals(path) || "/".equals(path) || "/results".equals(path)
                || "/winners".equals(path) || "/hackathonTimeline".equals(path)
                || isPublicResource(path) || isReactPage(path)) {
            // System.out.println("NOT CHECKING TOKEN: " + path);
            filterChain.doFilter(request, response);
            return;
        }

        String token = request.getHeader("Authorization");

        if (token == null) {
            response.setStatus(HttpServletResponse.SC_FORBIDDEN);
            response.getWriter().write("Token not found");
            return;
        }
        if (token != null && token.startsWith("Bearer ")) {
            // try{
            // String username = jwtTokenProvider.getEmailFromToken(token.substring(7));
            // }
            // catch(Exception e) {
            // System.out.println("Invalid token");
            // filterChain.doFilter(request, response);
            // return;
            // }

            if (!jwtTokenProvider.validateToken(token.substring(7))) {
                response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                response.getWriter().write("Invalid token");
                return;
            }

            String username = jwtTokenProvider.getEmailFromToken(token.substring(7));

            token = token.substring(7);

            if (TokenBlacklist.isBlacklisted(token)) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write("This token has been revoked");
                return;
            }

            // System.out.println("Username: " + username);
            if (username != null) {
                Collection<GrantedAuthority> authorities = jwtTokenProvider.getAuthoritiesFromToken(token);
                Authentication authentication = new UsernamePasswordAuthenticationToken(username, null, authorities);
                SecurityContextHolder.getContext().setAuthentication(authentication);
            }
        }
        filterChain.doFilter(request, response);
    }
}
