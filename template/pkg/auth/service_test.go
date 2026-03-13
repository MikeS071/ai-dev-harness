package auth

import (
	"errors"
	"testing"
	"time"
)

func TestServiceLoginSuccess(t *testing.T) {
	hash, err := HashPassword("change-me-now")
	if err != nil {
		t.Fatalf("hash password: %v", err)
	}

	service, err := NewService(BootstrapConfig{
		AdminEmail:        "admin@example.com",
		AdminPasswordHash: hash,
		TokenSecret:       "0123456789abcdef0123456789abcdef",
		AccessTokenTTL:    time.Hour,
	})
	if err != nil {
		t.Fatalf("new service: %v", err)
	}

	response, err := service.Login("admin@example.com", "change-me-now")
	if err != nil {
		t.Fatalf("login: %v", err)
	}
	if response.TokenType != "Bearer" {
		t.Fatalf("expected bearer token got %q", response.TokenType)
	}
	if response.Actor.Email != "admin@example.com" {
		t.Fatalf("unexpected actor: %+v", response.Actor)
	}
}

func TestServiceLoginRejectsInvalidCredentials(t *testing.T) {
	hash, err := HashPassword("change-me-now")
	if err != nil {
		t.Fatalf("hash password: %v", err)
	}

	service, err := NewService(BootstrapConfig{
		AdminEmail:        "admin@example.com",
		AdminPasswordHash: hash,
		TokenSecret:       "0123456789abcdef0123456789abcdef",
		AccessTokenTTL:    time.Hour,
	})
	if err != nil {
		t.Fatalf("new service: %v", err)
	}

	_, err = service.Login("admin@example.com", "wrong-password")
	if !errors.Is(err, ErrInvalidCredentials) {
		t.Fatalf("expected invalid credentials error got %v", err)
	}
}

func TestServiceRejectsShortSecret(t *testing.T) {
	hash, err := HashPassword("change-me-now")
	if err != nil {
		t.Fatalf("hash password: %v", err)
	}

	_, err = NewService(BootstrapConfig{
		AdminEmail:        "admin@example.com",
		AdminPasswordHash: hash,
		TokenSecret:       "short-secret",
		AccessTokenTTL:    time.Hour,
	})
	if err == nil {
		t.Fatal("expected new service to fail for short secret")
	}
}

func TestServiceAuthenticateRoundTrip(t *testing.T) {
	hash, err := HashPassword("change-me-now")
	if err != nil {
		t.Fatalf("hash password: %v", err)
	}

	service, err := NewService(BootstrapConfig{
		AdminEmail:        "admin@example.com",
		AdminPasswordHash: hash,
		TokenSecret:       "0123456789abcdef0123456789abcdef",
		AccessTokenTTL:    time.Hour,
	})
	if err != nil {
		t.Fatalf("new service: %v", err)
	}

	response, err := service.Login("admin@example.com", "change-me-now")
	if err != nil {
		t.Fatalf("login: %v", err)
	}

	actor, err := service.Authenticate(response.AccessToken)
	if err != nil {
		t.Fatalf("authenticate: %v", err)
	}
	if actor.Role != "admin" {
		t.Fatalf("unexpected actor: %+v", actor)
	}
}
