package com.vladkorobov.ct_mri_viewer_api.model;

import com.vladkorobov.ct_mri_viewer_api.model.enumeration.UserRole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.io.Serializable;

@Table(name = "roles")
@Entity
@NoArgsConstructor
@Getter
@Setter
public class Role implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column (name = "role_id", updatable = false, nullable = false)
    private Long roleId;

    @Column(name = "role", nullable = false, length = 30)
    @Enumerated(value = EnumType.STRING)
    private UserRole role;

    @ManyToOne
    @JoinColumn(
            name = "user_id",
            nullable = false,
            referencedColumnName = "user_id",
            foreignKey = @ForeignKey(name = "role_user_fk")
    )
    private User user;

    public Role(UserRole userRole) {
        this.role = userRole;
    }


}
