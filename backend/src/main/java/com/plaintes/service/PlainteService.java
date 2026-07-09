package com.plaintes.service;

import com.plaintes.dto.*;
import com.plaintes.exception.ApiException;
import com.plaintes.model.*;
import com.plaintes.repository.CategorieRepository;
import com.plaintes.repository.PlainteRepository;
import com.plaintes.repository.UserRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PlainteService {

    private final PlainteRepository plainteRepository;
    private final CategorieRepository categorieRepository;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;
    private final NotificationService notificationService;

    public PlainteService(PlainteRepository plainteRepository, CategorieRepository categorieRepository,
                           UserRepository userRepository, CurrentUserService currentUserService,
                           NotificationService notificationService) {
        this.plainteRepository = plainteRepository;
        this.categorieRepository = categorieRepository;
        this.userRepository = userRepository;
        this.currentUserService = currentUserService;
        this.notificationService = notificationService;
    }

    public List<PlainteDto> listWithActions(User currentUser) {
        List<Plainte> plaintes = currentUserService.isStaff(currentUser)
                ? plainteRepository.findAllByOrderByDateSoumissionDesc()
                : plainteRepository.findByCitoyenOrderByDateSoumissionDesc(currentUser);
        return plaintes.stream().map(p -> PlainteDto.fromEntity(p, true)).collect(Collectors.toList());
    }

    public List<PlainteDto> list(User currentUser, String statut, String priorite, Long categorieId, String q) {
        Specification<Plainte> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (!currentUserService.isStaff(currentUser)) {
                predicates.add(cb.equal(root.get("citoyen"), currentUser));
            }
            if (statut != null && !statut.isBlank()) {
                predicates.add(cb.equal(root.get("statut"), Statut.valueOf(statut)));
            }
            if (priorite != null && !priorite.isBlank()) {
                predicates.add(cb.equal(root.get("priorite"), Priorite.valueOf(priorite)));
            }
            if (categorieId != null) {
                predicates.add(cb.equal(root.get("categorie").get("id"), categorieId));
            }
            if (q != null && !q.isBlank()) {
                String like = "%" + q.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("titre")), like),
                        cb.like(cb.lower(root.get("description")), like)
                ));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return plainteRepository.findAll(spec, org.springframework.data.domain.Sort.by(
                        org.springframework.data.domain.Sort.Direction.DESC, "dateSoumission"))
                .stream()
                .map(p -> PlainteDto.fromEntity(p, false))
                .collect(Collectors.toList());
    }

    public PlainteDto create(User currentUser, PlainteCreateRequest req) {
        Plainte p = new Plainte();
        p.setCitoyen(currentUser);
        p.setTitre(req.getTitre());
        p.setDescription(req.getDescription());
        p.setLocalisation(req.getLocalisation());
        if (req.getCategorieId() != null) {
            Categorie cat = categorieRepository.findById(req.getCategorieId())
                    .orElseThrow(() -> new ApiException("Catégorie introuvable", HttpStatus.NOT_FOUND));
            p.setCategorie(cat);
        }
        Plainte saved = plainteRepository.save(p);
        return PlainteDto.fromEntity(saved, true);
    }

    @Transactional
    public PlainteDto getDetail(User currentUser, Long id) {
        Plainte p = findOrThrow(id);
        checkCanView(currentUser, p);
        notificationService.markPlainteNotificationsRead(currentUser, p);
        return PlainteDto.fromEntity(p, true);
    }

    public PlainteDto update(User currentUser, Long id, PlainteUpdateRequest req) {
        currentUserService.requireStaff(currentUser);
        Plainte p = findOrThrow(id);
        Statut oldStatut = p.getStatut();

        if (req.getTitre() != null) p.setTitre(req.getTitre());
        if (req.getDescription() != null) p.setDescription(req.getDescription());
        if (req.getLocalisation() != null) p.setLocalisation(req.getLocalisation());
        if (req.getCategorieId() != null) {
            Categorie cat = categorieRepository.findById(req.getCategorieId())
                    .orElseThrow(() -> new ApiException("Catégorie introuvable", HttpStatus.NOT_FOUND));
            p.setCategorie(cat);
        }
        if (req.getStatut() != null) p.setStatut(Statut.valueOf(req.getStatut()));
        if (req.getPriorite() != null) p.setPriorite(Priorite.valueOf(req.getPriorite()));
        if (req.getResponsableId() != null) {
            User resp = userRepository.findById(req.getResponsableId())
                    .orElseThrow(() -> new ApiException("Responsable introuvable", HttpStatus.NOT_FOUND));
            p.setResponsable(resp);
        }

        Plainte saved = plainteRepository.save(p);

        if (oldStatut != saved.getStatut()) {
            notificationService.notify(saved.getCitoyen(), saved,
                    "Le statut de votre plainte #" + saved.getId() + " a changé : " + libelleStatut(saved.getStatut()));
        }

        return PlainteDto.fromEntity(saved, true);
    }

    public ActionDto addAction(User currentUser, Long id, ActionRequest req) {
        currentUserService.requireStaff(currentUser);
        Plainte p = findOrThrow(id);

        Action action = new Action();
        action.setPlainte(p);
        action.setAuteur(currentUser);
        action.setDescription(req.getDescription());
        p.getActions().add(action);
        plainteRepository.save(p);

        String preview = req.getDescription().length() > 80
                ? req.getDescription().substring(0, 80) : req.getDescription();
        notificationService.notify(p.getCitoyen(), p,
                "Une action a été ajoutée à votre plainte #" + p.getId() + ": " + preview);

        Action saved = p.getActions().get(p.getActions().size() - 1);
        return ActionDto.fromEntity(saved);
    }

    public void delete(User currentUser, Long id) {
        Plainte p = findOrThrow(id);
        boolean isOwner = p.getCitoyen().getId().equals(currentUser.getId());
        if (!isOwner && !currentUserService.isAdmin(currentUser)) {
            throw new ApiException("Accès refusé.", HttpStatus.FORBIDDEN);
        }
        plainteRepository.delete(p);
    }

    private void checkCanView(User currentUser, Plainte p) {
        boolean isOwner = p.getCitoyen().getId().equals(currentUser.getId());
        if (!isOwner && !currentUserService.isStaff(currentUser)) {
            throw new ApiException("Accès refusé.", HttpStatus.FORBIDDEN);
        }
    }

    private Plainte findOrThrow(Long id) {
        return plainteRepository.findById(id)
                .orElseThrow(() -> new ApiException("Plainte introuvable", HttpStatus.NOT_FOUND));
    }

    private String libelleStatut(Statut s) {
        return switch (s) {
            case en_cours -> "En cours";
            case resolue -> "Résolue";
            case fermee -> "Fermée";
        };
    }
}
