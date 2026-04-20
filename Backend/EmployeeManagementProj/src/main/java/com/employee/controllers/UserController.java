package com.employee.controllers;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.employee.entities.User;
import com.employee.repository.UserRepository;
import com.employee.response.AuthResponse;
import com.employee.services.JwtService;

@RestController
@CrossOrigin(origins="http://localhost:4200")
@RequestMapping("/api/auth")
public class UserController {
	
	@Autowired
	private UserRepository userRepo;
    @Autowired
    private AuthenticationManager authManager;
    @Autowired
    private JwtService jwtService;
    @Autowired
    private PasswordEncoder passwordEncoder;
    
	@PostMapping("/registerUser")
	public ResponseEntity<String> registerUser(@RequestBody User user) {
		try {
			user.setUserId(null);
			user.setPassword(passwordEncoder.encode(user.getPassword()));
			user.setEmail(user.getEmail());
			userRepo.save(user);
			return new ResponseEntity<>("User registered successfully!!!",HttpStatus.OK);
		}catch(Exception e) {
			return new ResponseEntity<>("Error:Could not register user due to "+e.getMessage(),HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PostMapping("/login")
	public ResponseEntity<AuthResponse> loginUser(@RequestBody User user){
		 Authentication auth = authManager.authenticate(
		            new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword())
		        );
		 if(auth.isAuthenticated()) {
			 String token = jwtService.generateToekn(user.getEmail());
			 User userData = userRepo.findByEmail(user.getEmail());
//			 System.out.println(userData);
			 AuthResponse response = new AuthResponse(token,"User logged in successfully!!!", userData);
		     return ResponseEntity.ok(response);
//			 return ResponseEntity.ok(new AuthResponse(token,"Login successful",userData ));
		 }else {
			 throw new UsernameNotFoundException("Invalid user request");
		 }
	}
	 // Define where to save images (e.g., C:/uploads/ or relative to project)
    private final String UPLOAD_DIR = System.getProperty("user.dir") + "/src/main/resources/static/uploads/";

	@PostMapping("/updateProfile")
	  public ResponseEntity<?> updateProfile(
	            @RequestParam("userName") String userName,
	            @RequestParam("email") String email,
	            @RequestParam("role") String role,
	            @RequestParam(value = "imageFile", required = false) MultipartFile imageFile) {

	        try {
	            // 1. Find the existing user
	            User user = userRepo.findByEmail(email);
	            if (user == null) return ResponseEntity.status(404).body("User not found");

	            // 2. Handle File Upload if a new file is provided
	            if (imageFile != null && !imageFile.isEmpty()) {
	                // Ensure directory exists
	                File directory = new File(UPLOAD_DIR);
	                if (!directory.exists()) directory.mkdirs();

	                // Generate a unique filename to avoid overwriting
	                String fileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
	                Path path = Paths.get(UPLOAD_DIR + fileName);
	                
	                // Save the file to the PC
	                Files.copy(imageFile.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);
	                
	                // Update user's image path in Database
	                user.setImage(fileName);
	            }

	            // 3. Update other fields
	            user.setUserName(userName);
	            user.setRole(role);
	            userRepo.save(user);
	            Map<String, Object> response = new HashMap<>();
	            response.put("message", "Profile updated successfully!");
	            response.put("user", user); // This is the updated user object

	            return ResponseEntity.ok(response);

	        } catch (IOException e) {
	            return ResponseEntity.status(500).body("Error saving file: " + e.getMessage());
	        }
	    }
}
