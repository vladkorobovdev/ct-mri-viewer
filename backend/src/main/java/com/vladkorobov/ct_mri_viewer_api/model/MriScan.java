package com.vladkorobov.ct_mri_viewer_api.model;

import com.vladkorobov.ct_mri_viewer_api.model.enumeration.ScanStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "mri_scans")
@Getter
@Setter
public class MriScan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "technician_id")
    private Technician technician;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    @Column(name = "scan_date", nullable = false)
    private LocalDateTime scanDate;

    @Column(name = "parameters", columnDefinition = "TEXT")
    private String parameters;

    @Column(name = "medical_description", columnDefinition = "TEXT")
    private String medicalDescription;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    private ScanStatus status = ScanStatus.UNVERIFIED;

    @Column(name = "rejection_reason", columnDefinition = "TEXT")
    private String rejectionReason;

    @Column(name = "is_external", nullable = false)
    private Boolean isExternal = false;

    @OneToMany(mappedBy = "mriScan", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DicomFile> dicomFiles = new ArrayList<>();
}
