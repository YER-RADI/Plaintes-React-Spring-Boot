package com.plaintes.config;

import com.plaintes.model.*;
import com.plaintes.repository.CategorieRepository;
import com.plaintes.repository.ProfilUtilisateurRepository;
import com.plaintes.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds a default administrator account and a few starter categories the very first
 * time the application runs against an empty database - mirrors what you'd otherwise
 * do with `python manage.py createsuperuser` + the Django admin in the original app.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProfilUtilisateurRepository profilRepository;
    private final CategorieRepository categorieRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, ProfilUtilisateurRepository profilRepository,
                       CategorieRepository categorieRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.profilRepository = profilRepository;
        this.categorieRepository = categorieRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@plaintes.local");
            admin.setFirstName("Admin");
            admin.setLastName("Système");
            admin.setPassword(passwordEncoder.encode("admin1234"));
            ProfilUtilisateur profil = new ProfilUtilisateur(admin, Role.administrateur);
            admin.setProfil(profil);
            userRepository.save(admin);
            System.out.println("==============================================================");
            System.out.println(" Compte administrateur créé automatiquement :");
            System.out.println("   username: admin   |  password: admin1234");
            System.out.println(" Pensez à changer ce mot de passe en production.");
            System.out.println("==============================================================");
        }

        if (categorieRepository.count() == 0) {
            categorieRepository.save(makeCategorie("Voirie / Mairie", CategorieType.mairie,
                    "Problèmes liés aux services municipaux"));
            categorieRepository.save(makeCategorie("Entreprise", CategorieType.entreprise,
                    "Plaintes concernant une entreprise ou un commerce"));
            categorieRepository.save(makeCategorie("Service Public", CategorieType.service_public,
                    "Problèmes liés à un service public"));
            categorieRepository.save(makeCategorie("Environnement", CategorieType.environnement,
                    "Pollution, déchets, nuisances environnementales"));
            categorieRepository.save(makeCategorie("Sécurité", CategorieType.securite,
                    "Problèmes de sécurité publique"));
            categorieRepository.save(makeCategorie("Autre", CategorieType.autre,
                    "Autres types de plaintes"));
        }
    }

    private Categorie makeCategorie(String nom, CategorieType type, String description) {
        Categorie c = new Categorie();
        c.setNom(nom);
        c.setType(type);
        c.setDescription(description);
        return c;
    }
}
