package com.plaintes.service;

import com.plaintes.dto.CategorieDto;
import com.plaintes.dto.CategorieRequest;
import com.plaintes.exception.ApiException;
import com.plaintes.model.Categorie;
import com.plaintes.model.CategorieType;
import com.plaintes.model.User;
import com.plaintes.repository.CategorieRepository;
import com.plaintes.repository.PlainteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategorieService {

    private final CategorieRepository categorieRepository;
    private final PlainteRepository plainteRepository;
    private final CurrentUserService currentUserService;

    public CategorieService(CategorieRepository categorieRepository, PlainteRepository plainteRepository,
                             CurrentUserService currentUserService) {
        this.categorieRepository = categorieRepository;
        this.plainteRepository = plainteRepository;
        this.currentUserService = currentUserService;
    }

    /** Simple list, usable by any authenticated user (needed to populate form dropdowns). */
    public List<CategorieDto> listAll() {
        return categorieRepository.findAllByOrderByNomAsc().stream()
                .map(CategorieDto::fromEntity)
                .collect(Collectors.toList());
    }

    /** Admin view: includes the number of linked plaintes for each category. */
    public List<CategorieDto> listForAdmin(User currentUser) {
        currentUserService.requireAdmin(currentUser);
        return categorieRepository.findAllByOrderByNomAsc().stream()
                .map(c -> {
                    CategorieDto dto = CategorieDto.fromEntity(c);
                    dto.setNbPlaintes(plainteRepository.countByCategorie(c));
                    return dto;
                })
                .collect(Collectors.toList());
    }

    public CategorieDto create(User currentUser, CategorieRequest req) {
        currentUserService.requireAdmin(currentUser);
        Categorie c = new Categorie();
        applyRequest(c, req);
        return CategorieDto.fromEntity(categorieRepository.save(c));
    }

    public CategorieDto update(User currentUser, Long id, CategorieRequest req) {
        currentUserService.requireAdmin(currentUser);
        Categorie c = categorieRepository.findById(id)
                .orElseThrow(() -> new ApiException("Catégorie introuvable", HttpStatus.NOT_FOUND));
        applyRequest(c, req);
        return CategorieDto.fromEntity(categorieRepository.save(c));
    }

    private void applyRequest(Categorie c, CategorieRequest req) {
        c.setNom(req.getNom());
        c.setDescription(req.getDescription());
        try {
            c.setType(CategorieType.valueOf(req.getType()));
        } catch (Exception e) {
            c.setType(CategorieType.autre);
        }
    }
}
