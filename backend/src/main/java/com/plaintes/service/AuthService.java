package com.plaintes.service;

import com.plaintes.dto.*;
import com.plaintes.exception.ApiException;
import com.plaintes.model.ProfilUtilisateur;
import com.plaintes.model.Role;
import com.plaintes.model.User;
import com.plaintes.repository.UserRepository;
import com.plaintes.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                        JwtUtil jwtUtil, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.authenticationManager = authenticationManager;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByUsername(req.getUsername())) {
            throw new ApiException("Ce nom d'utilisateur est déjà pris.", HttpStatus.BAD_REQUEST);
        }
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new ApiException("Cet email est déjà utilisé.", HttpStatus.BAD_REQUEST);
        }

        User user = new User();
        user.setUsername(req.getUsername());
        user.setEmail(req.getEmail());
        user.setFirstName(req.getFirstName());
        user.setLastName(req.getLastName());
        user.setPassword(passwordEncoder.encode(req.getPassword()));

        ProfilUtilisateur profil = new ProfilUtilisateur(user, Role.citoyen);
        user.setProfil(profil);

        User saved = userRepository.save(user);
        String token = jwtUtil.generateToken(saved.getUsername());
        return new AuthResponse(token, UserDto.fromEntity(saved));
    }

    public AuthResponse login(LoginRequest req) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getUsername(), req.getPassword())
        );
        User user = userRepository.findByUsername(req.getUsername())
                .orElseThrow(() -> new ApiException("Utilisateur introuvable", HttpStatus.NOT_FOUND));
        String token = jwtUtil.generateToken(user.getUsername());
        return new AuthResponse(token, UserDto.fromEntity(user));
    }
}
