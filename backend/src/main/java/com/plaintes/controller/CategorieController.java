package com.plaintes.controller;

import com.plaintes.dto.CategorieDto;
import com.plaintes.dto.CategorieRequest;
import com.plaintes.service.CategorieService;
import com.plaintes.service.CurrentUserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategorieController {

    private final CategorieService categorieService;
    private final CurrentUserService currentUserService;

    public CategorieController(CategorieService categorieService, CurrentUserService currentUserService) {
        this.categorieService = categorieService;
        this.currentUserService = currentUserService;
    }

    /** Plain list for dropdowns - any authenticated user. */
    @GetMapping
    public List<CategorieDto> list() {
        return categorieService.listAll();
    }

    /** Admin list with usage counts. */
    @GetMapping("/admin")
    public List<CategorieDto> listForAdmin() {
        return categorieService.listForAdmin(currentUserService.getCurrentUser());
    }

    @PostMapping
    public CategorieDto create(@Valid @RequestBody CategorieRequest req) {
        return categorieService.create(currentUserService.getCurrentUser(), req);
    }

    @PutMapping("/{id}")
    public CategorieDto update(@PathVariable Long id, @Valid @RequestBody CategorieRequest req) {
        return categorieService.update(currentUserService.getCurrentUser(), id, req);
    }
}
