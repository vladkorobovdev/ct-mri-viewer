package com.vladkorobov.ct_mri_viewer_api.model.dto.auth;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.json.Json;
import jakarta.json.JsonObject;

public record AuthDTO(
        @JsonProperty("email") String email,
        @JsonProperty("password") String password
) {

    // Needed for integration testing
    public JsonObject convertToJSON() {
        return Json.createObjectBuilder()
                .add("email", email())
                .add("password", password())
                .build();
    }

}