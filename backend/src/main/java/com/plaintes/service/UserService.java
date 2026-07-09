package com.plaintes.service;

import com.plaintes.dto.ProfilUpdateRequest;
import com.plaintes.dto.RoleUpdateRequest;
import com.plaintes.dto.UserDto;
import com.plaintes.exception.ApiException;
import com.plaintes.model.ProfilUtilisateur;
import com.plaintes.model.Role;
import com.plaintes.model.User;
import com.plaintes.repository.ProfilUtilisateurRepository;
import com.plaintes.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final ProfilUtilisateurRepository profilRepository;
    private final CurrentUserService currentUserService;

    public UserService(UserRepository userRepository, ProfilUtilisateurRepository profilRepository,
                        CurrentUserService currentUserService) {
        this.userRepository = userRepository;
        this.profilRepository = profilRepository;
        this.currentUserService = currentUserService;
    }

    public List<UserDto> listAll(User currentUser) {
        currentUserService.requireAdmin(currentUser);
        return userRepository.findAll().stream().map(UserDto::fromEntity).collect(Collectors.toList());
    }

    /** Users eligible to be assigned as "responsable" on a plainte (staff members). */
    public List<UserDto> listAssignable() {
        return userRepository.findByProfil_RoleIn(List.of(Role.responsable, Role.employe, Role.administrateur))
                .stream().map(UserDto::fromEntity).collect(Collectors.toList());
    }

    public UserDto changeRole(User currentUser, Long targetUserId, RoleUpdateRequest req) {
        currentUserService.requireAdmin(currentUser);
        User target = userRepository.findById(targetUserId)
                .orElseThrow(() -> new ApiException("Utilisateur introuvable", HttpStatus.NOT_FOUND));

        ProfilUtilisateur profil = profilRepository.findByUser(target)
                .orElseGet(() -> new ProfilUtilisateur(target, Role.citoyen));

        try {
            profil.setRole(Role.valueOf(req.getRole()));
        } catch (IllegalArgumentException e) {
            throw new ApiException("Rôle invalide", HttpStatus.BAD_REQUEST);
        }
        profil.setUser(target);
        profilRepository.save(profil);

        User refreshed = userRepository.findById(targetUserId).orElseThrow();
        return UserDto.fromEntity(refreshed);
    }

    public UserDto getProfile(User currentUser) {
        return UserDto.fromEntity(currentUser);
    }

    public UserDto updateProfile(User currentUser, ProfilUpdateRequest req) {
        if (req.getFirstName() != null) currentUser.setFirstName(req.getFirstName());
        if (req.getLastName() != null) currentUser.setLastName(req.getLastName());
        if (req.getEmail() != null) currentUser.setEmail(req.getEmail());

        ProfilUtilisateur profil = profilRepository.findByUser(currentUser)
                .orElseGet(() -> new ProfilUtilisateur(currentUser, Role.citoyen));
        if (req.getTelephone() != null) profil.setTelephone(req.getTelephone());
        if (req.getAdresse() != null) profil.setAdresse(req.getAdresse());
        profil.setUser(currentUser);

        userRepository.save(currentUser);
        profilRepository.save(profil);

        User refreshed = userRepository.findById(currentUser.getId()).orElseThrow();
        return UserDto.fromEntity(refreshed);
    }
}
