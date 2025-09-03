package com.example.demo.JwtUtil;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
     BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
       http
           .csrf(csrf -> csrf.disable())
           .authorizeHttpRequests(auth -> auth
//        		   .requestMatchers(
//                           "/v3/api-docs/**",
//                           "/swagger-ui/**",
//                           "/swagger-ui.html",
//                           "/swagger-ui/index.html"
//                       ).permitAll()
           		.requestMatchers("/api/users/register", "/api/users/verify-otp","/api/users/login","/api/users/decode","/api/users/forgot-password","/api/users/reset-password","/api/users/update").permitAll()

               .anyRequest().authenticated()
           )
           .httpBasic(Customizer.withDefaults()); 
//       .httpBasic(httpBasic -> {}); 
       return http.build();
   }
}
