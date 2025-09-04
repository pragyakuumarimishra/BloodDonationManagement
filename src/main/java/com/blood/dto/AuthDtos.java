package com.blood.dto;

import com.blood.model.User;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    public record SignupRequest(
            @NotBlank @Size(min=4, max=50) String username,
            @NotBlank @Size(min=6, max=100) String password,
            String role // optional
    ) {}

    public record LoginRequest(
            @NotBlank String username,
            @NotBlank String password
    ) {}

    public record AuthResponse(
            String token,
            String username,
            User.Role role
    ) {}
}