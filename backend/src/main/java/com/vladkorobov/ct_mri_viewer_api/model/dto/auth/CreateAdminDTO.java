package com.vladkorobov.ct_mri_viewer_api.model.dto.auth;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;

public record CreateAdminDTO(
        @Schema(example = "admin")
        @JsonProperty("first_name") String firstName,
        @Schema(example = "admin")
        @JsonProperty("last_name") String secondName,
        @Schema(example = "admin@admin.com")
        @JsonProperty("email") String email,
        @Schema(example = "+48000000000")
        @JsonProperty("phone") String phone,
        @Schema(example = "admin")
        @JsonProperty("password") String password
) {
}