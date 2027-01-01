package com.vladkorobov.ct_mri_viewer_api.repository;

import com.vladkorobov.ct_mri_viewer_api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    @Query("SELECT u FROM User u WHERE u.email = :email")
    Optional<User> findByPrincipal(@Param(value = "email") String email);
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
}
