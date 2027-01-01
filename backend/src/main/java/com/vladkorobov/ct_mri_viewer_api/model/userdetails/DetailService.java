package com.vladkorobov.ct_mri_viewer_api.model.userdetails;

import com.vladkorobov.ct_mri_viewer_api.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service(value = "detailService")
public class DetailService implements UserDetailsService {

    private final UserRepository userRepository;

    public DetailService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public org.springframework.security.core.userdetails.UserDetails loadUserByUsername(String principal) throws UsernameNotFoundException {
        return this
                .userRepository
                .findByPrincipal(principal)
                .map(CustomUserDetails::new) //
                .orElseThrow(() -> new UsernameNotFoundException(principal + " not found"));
    }

}
