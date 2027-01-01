package com.vladkorobov.ct_mri_viewer_api.repository;

import com.vladkorobov.ct_mri_viewer_api.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
}
