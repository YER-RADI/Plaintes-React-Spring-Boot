package com.plaintes.service;

import com.plaintes.dto.CategorieDto;
import com.plaintes.dto.NotificationDto;
import com.plaintes.dto.PlainteDto;
import com.plaintes.model.*;
import com.plaintes.repository.CategorieRepository;
import com.plaintes.repository.PlainteRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final PlainteRepository plainteRepository;
    private final CategorieRepository categorieRepository;
    private final CurrentUserService currentUserService;
    private final NotificationService notificationService;

    public DashboardService(PlainteRepository plainteRepository, CategorieRepository categorieRepository,
                             CurrentUserService currentUserService, NotificationService notificationService) {
        this.plainteRepository = plainteRepository;
        this.categorieRepository = categorieRepository;
        this.currentUserService = currentUserService;
        this.notificationService = notificationService;
    }

    public Map<String, Object> getDashboard(User currentUser) {
        Map<String, Object> result = new LinkedHashMap<>();
        Role role = currentUserService.getRole(currentUser);
        result.put("role", role.name());

        List<NotificationDto> notifs = notificationService.unread(currentUser);
        result.put("notifications", notifs);

        if (role == Role.citoyen) {
            List<Plainte> mine = plainteRepository.findByCitoyenOrderByDateSoumissionDesc(currentUser);
            Map<String, Object> stats = new LinkedHashMap<>();
            stats.put("total", mine.size());
            stats.put("enCours", mine.stream().filter(p -> p.getStatut() == Statut.en_cours).count());
            stats.put("resolues", mine.stream().filter(p -> p.getStatut() == Statut.resolue).count());
            stats.put("fermees", mine.stream().filter(p -> p.getStatut() == Statut.fermee).count());
            result.put("stats", stats);
            result.put("plaintes", mine.stream().limit(5)
                    .map(p -> PlainteDto.fromEntity(p, false)).collect(Collectors.toList()));
            return result;
        }

        // Staff / responsable / administrateur
        List<Plainte> all = plainteRepository.findAllByOrderByDateSoumissionDesc();
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("total", all.size());
        stats.put("enCours", all.stream().filter(p -> p.getStatut() == Statut.en_cours).count());
        stats.put("resolues", all.stream().filter(p -> p.getStatut() == Statut.resolue).count());
        stats.put("fermees", all.stream().filter(p -> p.getStatut() == Statut.fermee).count());
        stats.put("urgentes", all.stream().filter(p -> p.getPriorite() == Priorite.urgente).count());
        result.put("stats", stats);
        result.put("plaintes", all.stream().limit(10)
                .map(p -> PlainteDto.fromEntity(p, false)).collect(Collectors.toList()));

        List<Categorie> categories = categorieRepository.findAllByOrderByNomAsc();
        List<CategorieDto> parCategorie = categories.stream().map(c -> {
            CategorieDto dto = CategorieDto.fromEntity(c);
            dto.setNbPlaintes(plainteRepository.countByCategorie(c));
            return dto;
        }).sorted((a, b) -> Long.compare(
                b.getNbPlaintes() == null ? 0 : b.getNbPlaintes(),
                a.getNbPlaintes() == null ? 0 : a.getNbPlaintes()
        )).collect(Collectors.toList());
        result.put("parCategorie", parCategorie);

        return result;
    }
}
