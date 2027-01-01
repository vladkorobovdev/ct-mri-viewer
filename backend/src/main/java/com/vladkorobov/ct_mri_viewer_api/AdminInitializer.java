package com.vladkorobov.ct_mri_viewer_api;

import com.vladkorobov.ct_mri_viewer_api.model.Role;
import com.vladkorobov.ct_mri_viewer_api.model.User;
import com.vladkorobov.ct_mri_viewer_api.model.enumeration.UserRole;
import com.vladkorobov.ct_mri_viewer_api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class AdminInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.email:admin@admin.com}")
    private String adminEmail;

    @Value("${app.admin.password:admin}")
    private String adminPassword;

    @Value("${app.admin.phone:+48000000000}")
    private String adminPhone;

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.existsByEmail(adminEmail)) {
            return;
        }

        User admin = new User();
        admin.setFirstName("admin");
        admin.setLastName("admin");
        admin.setEmail(adminEmail);
        admin.setPhone(adminPhone);
        admin.setPasswordHash(passwordEncoder.encode(adminPassword));

        admin.setEnabled(true);
        admin.setAccountNonExpired(true);
        admin.setCredentialsNonExpired(true);
        admin.setLocked(false);

        Role adminRole = new Role();
        adminRole.setRole(UserRole.ADMIN);
        admin.addRole(adminRole);

        userRepository.save(admin);
    }
}