package com.vladkorobov.ct_mri_viewer_api.controller;

import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.AuthDTO;
import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.CreateAdminDTO;
import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.SignupDTO;
import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.UserResponse;
import com.vladkorobov.ct_mri_viewer_api.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.springframework.http.HttpStatus.CREATED;
import static org.springframework.http.HttpStatus.OK;

@RestController
@RequestMapping(path = "/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * Public APIs called when registering an employee
     *
     * @param dto
     * @return ResponseEntity
     * **/
    @PostMapping(path = "/register")
    public ResponseEntity<?> register(@Valid @RequestBody SignupDTO dto) {
        return ResponseEntity
                .status(CREATED)
                .body(this.authService.registerPatient(dto));
    }

    /**
     * Public API that allows an employee to login
     *
     * @param authDTO
     * @param request
     * @param response
     * @return AuthResponse
     * **/
    @PostMapping(path = "/login")
    public ResponseEntity<?> loginEmployee(
            @Valid @RequestBody AuthDTO authDTO,
            HttpServletRequest request,
            HttpServletResponse response
    ) {
        return new ResponseEntity<>(authService.login(authDTO, request, response), OK);
    }


    /**
     * Protected route only employees with the role ADMIN can hit
     *
     * @param authentication
     * @return String
     * **/
    @GetMapping(path = "/authenticated")
    @PreAuthorize(value = "hasAuthority('ADMIN')")
    public String getAuthenticated(Authentication authentication) {
        return "Admin name is " + authentication.getName();
    }

    /**
     * Protected route. Any authenticated employee can his this
     *
     * @param authentication
     * @return String
     * **/
    @GetMapping(path = "/employee")
    public String onlyEmployeesCanHitThisRoute(Authentication authentication) {
        return "An Admin or Employee can hit this rout. Employees name is " + authentication.getName();
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()
                || authentication instanceof AnonymousAuthenticationToken) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        List<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .toList();

        return ResponseEntity.ok(new UserResponse(authentication.getName(), roles));
    }

    @PostMapping("/create-admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> createAdmin(@RequestBody CreateAdminDTO dto) {
        authService.createAdmin(dto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}