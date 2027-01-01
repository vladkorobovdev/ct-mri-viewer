package com.vladkorobov.ct_mri_viewer_api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.PrimaryKeyJoinColumn;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "technicians")
@PrimaryKeyJoinColumn(name = "user_id")
@Getter
@Setter
public class Technician extends User {

    @Column(name = "workstation_number", nullable = false, length = 50)
    private String workstationNumber;
}
