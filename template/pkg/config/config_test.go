package config

import (
	"testing"
	"time"
)

func TestLoadUsesEnvironment(t *testing.T) {
	t.Setenv("PROJECT_NAME", "Starter")
	t.Setenv("API_PORT", "9090")
	t.Setenv("AUTH_SECRET", "0123456789abcdef0123456789abcdef")
	t.Setenv("AUTH_ACCESS_TOKEN_TTL", "30m")
	t.Setenv("AUTH_BOOTSTRAP_ADMIN_EMAIL", "owner@example.com")
	t.Setenv("AUTH_BOOTSTRAP_ADMIN_PASSWORD_HASH", "hash")

	cfg := Load()
	if cfg.ProjectName != "Starter" || cfg.APIPort != "9090" {
		t.Fatalf("unexpected config: %+v", cfg)
	}
	if cfg.AuthAccessTokenTTL != 30*time.Minute {
		t.Fatalf("expected 30m ttl got %s", cfg.AuthAccessTokenTTL)
	}
	if cfg.AuthBootstrapAdminEmail != "owner@example.com" {
		t.Fatalf("unexpected auth email: %s", cfg.AuthBootstrapAdminEmail)
	}
}

func TestLoadFallsBackOnInvalidDuration(t *testing.T) {
	t.Setenv("AUTH_ACCESS_TOKEN_TTL", "not-a-duration")

	cfg := Load()
	if cfg.AuthAccessTokenTTL != 24*time.Hour {
		t.Fatalf("expected fallback ttl got %s", cfg.AuthAccessTokenTTL)
	}
}
