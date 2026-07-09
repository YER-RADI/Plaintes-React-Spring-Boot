package com.plaintes.controller;

import com.plaintes.dto.*;
import com.plaintes.service.CurrentUserService;
import com.plaintes.service.PlainteService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plaintes")
public class PlainteController {

    private final PlainteService plainteService;
    private final CurrentUserService currentUserService;

    public PlainteController(PlainteService plainteService, CurrentUserService currentUserService) {
        this.plainteService = plainteService;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public List<PlainteDto> list(@RequestParam(required = false) String statut,
                                  @RequestParam(required = false) String priorite,
                                  @RequestParam(required = false) Long categorie,
                                  @RequestParam(required = false) String q) {
        return plainteService.list(currentUserService.getCurrentUser(), statut, priorite, categorie, q);
    }

    @PostMapping
    public PlainteDto create(@Valid @RequestBody PlainteCreateRequest req) {
        return plainteService.create(currentUserService.getCurrentUser(), req);
    }

    @GetMapping("/{id}")
    public PlainteDto detail(@PathVariable Long id) {
        return plainteService.getDetail(currentUserService.getCurrentUser(), id);
    }

    @PutMapping("/{id}")
    public PlainteDto update(@PathVariable Long id, @RequestBody PlainteUpdateRequest req) {
        return plainteService.update(currentUserService.getCurrentUser(), id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        plainteService.delete(currentUserService.getCurrentUser(), id);
    }

    @PostMapping("/{id}/actions")
    public ActionDto addAction(@PathVariable Long id, @Valid @RequestBody ActionRequest req) {
        return plainteService.addAction(currentUserService.getCurrentUser(), id, req);
    }
}
