package com.poonam.meetingconnect.service;

import com.poonam.meetingconnect.dto.AuthResponse;
import com.poonam.meetingconnect.dto.LoginRequest;
import com.poonam.meetingconnect.dto.RegisterRequest;
import com.poonam.meetingconnect.entity.User;
import com.poonam.meetingconnect.repository.UserRepository;
import com.poonam.meetingconnect.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    // ======Registration business logic======
    public void register(RegisterRequest request) {
        User existingUser = userRepository.findByEmail(request.getEmail());

        if(existingUser != null){
            throw new IllegalArgumentException("Email is already registered");
        }
        User user = new User();

        // Transfer data from DTO to Entity
        user.setName(request.getName());
        user.setEmail(request.getEmail());

        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Save user to database
        userRepository.save(user);
    }

    //===== Login business logic======
 public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail());

        if(user == null){
            throw new IllegalArgumentException("Invalid email or password");
        }
     // Verify entered password
        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        // if password not match
     if(!passwordMatches){
         throw new IllegalArgumentException("Invalid password");
     }
     // Generate JWT token after successful login
     String token = jwtService.generateToken(user.getEmail());

     // Return token and user details
     return new AuthResponse(
             token,
             user.getName(),
             user.getEmail()
     );
 }
}















