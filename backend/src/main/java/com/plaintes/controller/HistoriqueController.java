package com.plaintes.controller;

import com.plaintes.dto.PlainteDto;
import com.plaintes.service.CurrentUserService;
import com.plaintes.service.PlainteService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/historique")
public class HistoriqueController {

    private final PlainteService plainteService;
    private final CurrentUserService currentUserService;

    public HistoriqueController(PlainteService plainteService, CurrentUserService currentUserService) {
        this.plainteService = plainteService;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public List<PlainteDto> historique() {
        return plainteService.listWithActions(currentUserService.getCurrentUser());
    }
}
