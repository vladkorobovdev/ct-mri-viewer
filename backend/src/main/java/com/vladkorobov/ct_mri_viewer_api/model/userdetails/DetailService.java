package com.vladkorobov.ct_mri_viewer_api.model.userdetails;

import com.github.vladkorobovdev.session_authentication.repository.EmployeeRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service(value = "detailService")
public class DetailService implements UserDetailsService {

    private final EmployeeRepository employeeRepo;

    public DetailService(EmployeeRepository employeeRepo) {
        this.employeeRepo = employeeRepo;
    }

    @Override
    public UserDetails loadUserByUsername(String principal) throws UsernameNotFoundException {
        return this
                .employeeRepo
                .findByPrincipal(principal)
                .map(EmployeeDetails::new) //
                .orElseThrow(() -> new UsernameNotFoundException(principal + " not found"));
    }

}
