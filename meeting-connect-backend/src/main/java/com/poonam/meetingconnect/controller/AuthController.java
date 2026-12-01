package com.poonam.meetingconnect.controller;


import com.poonam.meetingconnect.dto.AuthResponse;
import com.poonam.meetingconnect.dto.LoginRequest;
import com.poonam.meetingconnect.dto.RegisterRequest;
import com.poonam.meetingconnect.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    // AuthService Inject
    private final AuthService authService;

    //=======Registration API========
    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody RegisterRequest request){
        authService.register(request);  // Call registration business logic

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("User registered successfully");
    }
    // ===== Login API =====
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request){
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }
}
