package com.plaintes.controller;

import com.plaintes.dto.ProfilUpdateRequest;
import com.plaintes.dto.UserDto;
import com.plaintes.service.CurrentUserService;
import com.plaintes.service.UserService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final UserService userService;
    private final CurrentUserService currentUserService;

    public ProfileController(UserService userService, CurrentUserService currentUserService) {
        this.userService = userService;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public UserDto get() {
        return userService.getProfile(currentUserService.getCurrentUser());
    }

    @PutMapping
    public UserDto update(@RequestBody ProfilUpdateRequest req) {
        return userService.updateProfile(currentUserService.getCurrentUser(), req);
    }
}
