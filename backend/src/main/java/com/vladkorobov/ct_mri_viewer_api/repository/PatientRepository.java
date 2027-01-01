package com.vladkorobov.ct_mri_viewer_api.repository;

import com.vladkorobov.ct_mri_viewer_api.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    boolean existsByPesel(String pesel);
}
