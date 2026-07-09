package com.plaintes.controller;

import com.plaintes.dto.AuthResponse;
import com.plaintes.dto.LoginRequest;
import com.plaintes.dto.RegisterRequest;
import com.plaintes.dto.UserDto;
import com.plaintes.service.AuthService;
import com.plaintes.service.CurrentUserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final CurrentUserService currentUserService;

    public AuthController(AuthService authService, CurrentUserService currentUserService) {
        this.authService = authService;
        this.currentUserService = currentUserService;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest req) {
        return authService.register(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return authService.login(req);
    }

    @GetMapping("/me")
    public UserDto me() {
        return UserDto.fromEntity(currentUserService.getCurrentUser());
    }
}
