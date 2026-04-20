package com.employee.config;

import java.util.Arrays;
import java.util.List;

import javax.sql.DataSource;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsPasswordService;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.rememberme.JdbcTokenRepositoryImpl;
import org.springframework.security.web.authentication.rememberme.PersistentTokenRepository;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import com.employee.filter.JwtAuthFilter;
import com.employee.services.UserInfoService;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;

    // Constructor injection for required dependencies
    public SecurityConfig(JwtAuthFilter jwtAuthFilter, 
                     UserDetailsService userDetailsService) {
	    this.jwtAuthFilter = jwtAuthFilter;
	    this.userDetailsService = userDetailsService;
    }
    @Bean
    public UserDetailsService userDetailsService() {
        return new UserInfoService(); // Ensure this matches your service class name
    }
	 @Bean
	    public PasswordEncoder passwordEncoder() {
	        return new BCryptPasswordEncoder();
	    }
	    @Bean
	    public AuthenticationProvider authenticationProvider(UserDetailsService userDetailsService, PasswordEncoder passwordEncoder) {
	        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider(userDetailsService);
	        // Use the 'userDetailsService' passed into the method argument
	        authProvider.setUserDetailsPasswordService((UserDetailsPasswordService) userDetailsService); 
	        authProvider.setPasswordEncoder(passwordEncoder);
	        return authProvider;
	    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager(); // This is correct... UNLESS
    }
    @Bean
    public PersistentTokenRepository persistentTokenRepository(DataSource dataSource) {
        JdbcTokenRepositoryImpl tokenRepository = new JdbcTokenRepositoryImpl();
        tokenRepository.setDataSource(dataSource);
        return tokenRepository;
    }
	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http, PersistentTokenRepository tokenRepository,JwtAuthFilter jwtAuthFilter) throws Exception{

		 http.		        
	        cors(cors -> cors.configurationSource(request -> {
	            var corsConfiguration = new CorsConfiguration();
	            corsConfiguration.setAllowedOrigins(List.of("http://localhost:4200"));
	            corsConfiguration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
	            corsConfiguration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type"));
	    	    corsConfiguration.setAllowedHeaders(List.of("*"));
	            corsConfiguration.setAllowCredentials(true);	
//	            UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
//	    	    source.registerCorsConfiguration("/**", configuration);
	            return corsConfiguration;
	        }))	        
	        .csrf(csrf -> csrf.disable())
	        .rememberMe(rememberMe -> rememberMe
	        		.tokenRepository(tokenRepository)
	                .key("uniqueAndSecretKey") // Essential to keep tokens valid after app restart
	                .tokenValiditySeconds(86400 * 7) // e.g., 7 days
	                .rememberMeParameter("rememberMe") // Must match the Angular form field name
	                .userDetailsService(userDetailsService)
	            ) 
	        .authorizeHttpRequests(auth -> auth
		            .requestMatchers("/api/auth/**").permitAll()
		            .requestMatchers("/employees/**").permitAll()
		            .requestMatchers("/uploads/**").permitAll()// Must match your Login controller URL
		            .anyRequest().authenticated()
		        )
	        .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
	        .authenticationProvider(authenticationProvider(userDetailsService,passwordEncoder()))
	        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
		 	
		  return http.build();
	}
	@Bean
	public CorsFilter corsFilter() {
	    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
	    CorsConfiguration config = new CorsConfiguration();
	    
	    config.setAllowCredentials(true);
	    config.addAllowedOrigin("http://localhost:4200"); // Your Angular URL
	    config.addAllowedHeader("*");
	    config.addAllowedMethod("*"); // Allows GET, POST, PUT, DELETE, OPTIONS
	    
	    source.registerCorsConfiguration("/**", config);
	    return new CorsFilter(source);
	}
	
}
