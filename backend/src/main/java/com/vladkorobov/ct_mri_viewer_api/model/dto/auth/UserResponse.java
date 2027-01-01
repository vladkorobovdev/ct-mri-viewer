package com.vladkorobov.ct_mri_viewer_api.model.dto.auth;

import java.util.List;

public record UserResponse(
        String email,
        List<String> roles
) {
}
