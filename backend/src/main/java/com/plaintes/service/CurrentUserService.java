package com.plaintes.service;

import com.plaintes.exception.ApiException;
import com.plaintes.model.Role;
import com.plaintes.model.User;
import com.plaintes.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CurrentUserService {

    private final UserRepository userRepository;

    public CurrentUserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /** The authenticated user, resolved fresh from the DB (so role/profile is always current). */
    public User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ApiException("Utilisateur introuvable", HttpStatus.UNAUTHORIZED));
    }

    public Role getRole(User user) {
        return user.getRole() != null ? user.getRole() : Role.citoyen;
    }

    public boolean isStaff(User user) {
        return List.of(Role.employe, Role.responsable, Role.administrateur).contains(getRole(user));
    }

    public boolean isResponsable(User user) {
        return List.of(Role.responsable, Role.administrateur).contains(getRole(user));
    }

    public boolean isAdmin(User user) {
        return getRole(user) == Role.administrateur;
    }

    public void requireAdmin(User user) {
        if (!isAdmin(user)) {
            throw new ApiException("Accès réservé aux administrateurs.", HttpStatus.FORBIDDEN);
        }
    }

    public void requireStaff(User user) {
        if (!isStaff(user)) {
            throw new ApiException("Accès réservé au personnel.", HttpStatus.FORBIDDEN);
        }
    }
}
