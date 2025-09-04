package com.blood.controller;

import com.blood.dto.AuthDtos.*;
import com.blood.model.User;
import com.blood.security.JwtService;
import com.blood.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final JwtService jwt;
    private final AuthenticationManager authManager;

    public AuthController(UserService userService, JwtService jwt, AuthenticationManager authManager) {
        this.userService = userService;
        this.jwt = jwt;
        this.authManager = authManager;
    }

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@Valid @RequestBody SignupRequest request) {
        User.Role role = request.role() == null ? User.Role.DONOR : User.Role.valueOf(request.role().toUpperCase());
        User user = userService.signup(request.username(), request.password(), role);
        String token = jwt.generate(user);
        return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), user.getRole()));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password()));
        SecurityContextHolder.getContext().setAuthentication(auth);
        User user = userService.findByUsername(request.username());
        String token = jwt.generate(user);
        return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), user.getRole()));
    }
}