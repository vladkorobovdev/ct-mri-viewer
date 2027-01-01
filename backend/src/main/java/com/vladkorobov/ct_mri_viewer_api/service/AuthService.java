package com.vladkorobov.ct_mri_viewer_api.service;

import com.vladkorobov.ct_mri_viewer_api.model.Patient;
import com.vladkorobov.ct_mri_viewer_api.model.Role;
import com.vladkorobov.ct_mri_viewer_api.model.User;
import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.AuthDTO;
import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.CreateAdminDTO;
import com.vladkorobov.ct_mri_viewer_api.model.dto.auth.SignupDTO;
import com.vladkorobov.ct_mri_viewer_api.model.enumeration.UserRole;
import com.vladkorobov.ct_mri_viewer_api.repository.PatientRepository;
import com.vladkorobov.ct_mri_viewer_api.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.context.SecurityContextHolderStrategy;
import org.springframework.security.core.session.SessionInformation;
import org.springframework.security.core.session.SessionRegistry;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.session.data.redis.RedisIndexedSessionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
@Setter
public class AuthService {
    @Value(value = "${custom.max.session}")
    private int maxSession;

    @Value(value = "${admin.email}")
    private String adminEmail;

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;

    private final PasswordEncoder passwordEncoder;

    private final SecurityContextRepository securityContextRepository;

    private final SecurityContextHolderStrategy securityContextHolderStrategy;

    private final AuthenticationManager authManager;

    private final RedisIndexedSessionRepository redisIndexedSessionRepository;

    private final SessionRegistry sessionRegistry;

    public AuthService(
            UserRepository userRepository,
            PatientRepository patientRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authManager,
            RedisIndexedSessionRepository redisIndexedSessionRepository, // TODO: replace it with the other interface e.g. SessionRepository<? extends Session> etc.
            SessionRegistry sessionRegistry,
            SecurityContextRepository securityContextRepository
    ) {
        this.userRepository = userRepository;
        this.patientRepository = patientRepository;
        this.passwordEncoder = passwordEncoder;
        this.authManager = authManager;
        this.redisIndexedSessionRepository = redisIndexedSessionRepository;
        this.sessionRegistry = sessionRegistry;
        this.securityContextRepository = securityContextRepository;
        this.securityContextHolderStrategy = SecurityContextHolder.getContextHolderStrategy();
    }

    /**
     * Method responsible for registering an employee
     *
     * @param dto is an object that contains user credentials
     * @throws IllegalStateException is thrown when a user email does not exist
     * @return String
     * **/
    @Transactional
    public Patient registerPatient(SignupDTO dto) {
        if (userRepository.existsByEmail(dto.email())) {
            throw new IllegalArgumentException("Email already in use");
        }
        if (userRepository.existsByPhone(dto.phone())) {
            throw new IllegalArgumentException("Phone already in use");
        }
        if (patientRepository.existsByPesel(dto.pesel())) {
            throw new IllegalArgumentException("PESEL already in use");
        }

        Patient patient = new Patient();
        patient.setFirstName(dto.firstName());
        patient.setLastName(dto.lastName());
        patient.setEmail(dto.email());
        patient.setPhone(dto.phone());
        patient.setPasswordHash(passwordEncoder.encode(dto.password()));
        patient.setPesel(dto.pesel());

        patient.setEnabled(true);
        patient.setAccountNonExpired(true);
        patient.setCredentialsNonExpired(true);
        patient.setLocked(false);

        Role patientRole = new Role();
        patientRole.setRole(UserRole.PATIENT);
        patient.addRole(patientRole);

        return patientRepository.save(patient);
    }

    @Transactional
    @PreAuthorize("hasRole('ADMIN')")
    public User createAdmin(CreateAdminDTO dto) {
        if (userRepository.existsByEmail(dto.email())) {
            throw new IllegalArgumentException("Email already in use");
        }
        if (userRepository.existsByPhone(dto.phone())) {
            throw new IllegalArgumentException("Phone already in use");
        }

        User admin = new User();
        admin.setFirstName(dto.firstName());
        admin.setLastName(dto.secondName());
        admin.setEmail(dto.email());
        admin.setPhone(dto.phone());
        admin.setPasswordHash(passwordEncoder.encode(dto.password()));

        admin.setEnabled(true);
        admin.setAccountNonExpired(true);
        admin.setCredentialsNonExpired(true);
        admin.setLocked(false);

        Role adminRole = new Role();
        adminRole.setRole(UserRole.ADMIN);
        admin.addRole(adminRole);

        return userRepository.save(admin);
    }

    /**
     * After an employee is authenticated via the auth manager, I am manually storing the authentication
     * For a better understanding, click the link below
     * <a href="https://docs.spring.io/spring-security/reference/servlet/authentication/session-management.html">...</a>
     *
     * @param dto is a record. It accepts email and password
     * @param request of type HttpServletRequest
     * @param response of type HttpServletResponse
     * @return String
     * **/
    public String login(AuthDTO dto, HttpServletRequest request, HttpServletResponse response) {
        // Validate User credentials
        Authentication authentication = authManager.authenticate(UsernamePasswordAuthenticationToken.unauthenticated(
                dto.email().trim(), dto.password()));

        // Validate session constraint is not exceeded
        validateMaxSession(authentication);

        // Create a new context
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);

        // Update SecurityContextHolder and Strategy
        this.securityContextHolderStrategy.setContext(context);
        this.securityContextRepository.saveContext(context, request, response);

        return "Logged In!";
    }

    /**
     * Method is responsible for validating user session is not exceeded. If it has been exceeded, the oldest valid
     * session is removed/ invalidated
     *
     * @param authentication of type Spring Core Authentication
     * */
    private void validateMaxSession(Authentication authentication) {
        // If max session is negative means unlimited session
        if (maxSession <= 0) {
            return;
        }

        var principal = (UserDetails) authentication.getPrincipal();
        List<SessionInformation> sessions = this.sessionRegistry.getAllSessions(principal, false);

        if (sessions.size() >= maxSession) {
            sessions.stream() //
                    // Gets the oldest session
                    .min(Comparator.comparing(SessionInformation::getLastRequest)) //
                    .ifPresent(sessionInfo -> this.redisIndexedSessionRepository.deleteById(sessionInfo.getSessionId()));
        }
    }

}
