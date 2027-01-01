package com.vladkorobov.ct_mri_viewer_api.model.dto.auth;

import com.fasterxml.jackson.annotation.JsonProperty;

public record SignupDTO(
        @JsonProperty("first_name") String firstName,
        @JsonProperty("second_name") String secondName,
        @JsonProperty("email") String email,
        @JsonProperty("password") String password
) {
}
