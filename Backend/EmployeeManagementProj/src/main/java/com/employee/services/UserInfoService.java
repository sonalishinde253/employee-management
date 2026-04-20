package com.employee.services;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsPasswordService;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.employee.entities.User;
import com.employee.repository.UserRepository;

@Service
public class UserInfoService implements UserDetailsService, UserDetailsPasswordService  {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    @Lazy
    private PasswordEncoder encoder;

    
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // Fetch user from DB using the email
        User user = userRepository.findByEmail(email);
                //.orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        // Convert your 'User' entity into a Spring Security 'UserDetails' object
        return org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail())
                .password(user.getPassword()) // This must be the hashed password
//                .authorities("USER")         // You can also load roles from DB here
                .build();
    }


	@Override
	public UserDetails updatePassword(UserDetails user, @Nullable String newPassword) {
		// TODO Auto-generated method stub
		return user;
	}
}
