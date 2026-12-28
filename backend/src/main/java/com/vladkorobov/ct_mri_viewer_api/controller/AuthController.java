package com.vladkorobov.ct_mri_viewer_api.controller;

import com.fasterxml.jackson.annotation.JsonProperty;

import io.swagger.v3.oas.annotations.media.Schema;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
class AuthController {

    public record LoginRequest(
            @Schema(example = "string@example.com") // TODO: remove later. for demo use
            String email,
            String password) {
    }

    public record SupabaseAuthResponse(
            @JsonProperty("access_token") String accessToken) {
    }

    @GetMapping("check-access")
    public ResponseEntity<Map<String, String>> test() {
        return ResponseEntity.ok(Map.of("Access", "Granted"));
    }

    @PostMapping("login")
    public ResponseEntity<Map<String, String>> login(
            @RequestBody LoginRequest dto) {
        RestClient restClient = RestClient.create();

        SupabaseAuthResponse response = restClient.post()
                .uri("http://supabase-auth:9999/token?grant_type=password")
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("email", dto.email, "password", dto.password))
                .retrieve()
                .body(SupabaseAuthResponse.class);

        return ResponseEntity.ok(Map.of("access token", response.accessToken));
    }
}
