package com.plaintes.controller;

import com.plaintes.dto.RoleUpdateRequest;
import com.plaintes.dto.UserDto;
import com.plaintes.service.CurrentUserService;
import com.plaintes.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final CurrentUserService currentUserService;

    public UserController(UserService userService, CurrentUserService currentUserService) {
        this.userService = userService;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public List<UserDto> list() {
        return userService.listAll(currentUserService.getCurrentUser());
    }

    @GetMapping("/assignable")
    public List<UserDto> assignable() {
        return userService.listAssignable();
    }

    @PutMapping("/{id}/role")
    public UserDto changeRole(@PathVariable Long id, @Valid @RequestBody RoleUpdateRequest req) {
        return userService.changeRole(currentUserService.getCurrentUser(), id, req);
    }
}
