package com.hackathon.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

        @Autowired
        private JwtTokenProvider jwtTokenProvider;

        private boolean isPublicResource(String path) {
                // Check for allowed extensions
                return path.endsWith(".html") || path.endsWith(".css") || path.endsWith(".js") || path.endsWith(".ico")
                                || path.endsWith(".json") || path.endsWith(".png") || path.endsWith(".map")
                                || path.endsWith(".jpg") || path.endsWith(".jpeg") || path.endsWith(".svg");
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

        @Bean
        public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
                http
                                .authorizeHttpRequests(auth -> auth
                                                .requestMatchers("/signup", "/login", "/apply", "/forgotPassword/**",
                                                                "/checkPassword/**",
                                                                "/changePassword", "/", "/Home", "/About", "/winners",
                                                                "/hackathonTimeline")
                                                .permitAll()
                                                .requestMatchers(request -> isPublicResource(request.getRequestURI()))
                                                .permitAll()
                                                .requestMatchers(request -> isReactPage(request.getRequestURI()))
                                                .permitAll()
                                                .requestMatchers("/userCheck/**", "/ideaSubmission")
                                                .hasRole("Participant")
                                                .requestMatchers("/judgeDashboard/**", "judgeIdea/**", "updateRatings")
                                                .hasRole("Judge")
                                                .requestMatchers("/panel/**", "ideas/**").hasRole("Panelist")
                                                .requestMatchers("/userstatus", "/acceptstatus", "/rejectstatus",
                                                                "/admin/hackathonTimeline")
                                                .hasRole("Administrator")
                                                .anyRequest().authenticated())
                                .csrf(csrf -> csrf.disable())
                                .addFilterBefore(new JwtTokenFilter(jwtTokenProvider),
                                                UsernamePasswordAuthenticationFilter.class);
                return http.build();
        }
}