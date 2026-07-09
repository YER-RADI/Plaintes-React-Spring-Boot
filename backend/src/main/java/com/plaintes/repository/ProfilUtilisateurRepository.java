package com.plaintes.repository;

import com.plaintes.model.ProfilUtilisateur;
import com.plaintes.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ProfilUtilisateurRepository extends JpaRepository<ProfilUtilisateur, Long> {
    Optional<ProfilUtilisateur> findByUser(User user);
    Optional<ProfilUtilisateur> findByUser_Id(Long userId);
}
