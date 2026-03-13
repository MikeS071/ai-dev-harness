package auth

import (
	"errors"
	"testing"
	"time"
)

func TestTokenManagerRoundTrip(t *testing.T) {
	manager, err := NewTokenManager("0123456789abcdef0123456789abcdef", time.Hour)
	if err != nil {
		t.Fatalf("new token manager: %v", err)
	}

	token, _, err := manager.Issue(Actor{UserID: "u_1", Email: "admin@example.com", Role: "admin"})
	if err != nil {
		t.Fatalf("issue token: %v", err)
	}

	actor, err := manager.Parse(token)
	if err != nil {
		t.Fatalf("parse token: %v", err)
	}
	if actor.UserID != "u_1" {
		t.Fatalf("unexpected actor: %+v", actor)
	}
}

func TestTokenManagerRejectsExpiredToken(t *testing.T) {
	manager, err := NewTokenManager("0123456789abcdef0123456789abcdef", -1*time.Second)
	if err == nil || manager != nil {
		t.Fatalf("expected constructor failure for negative ttl")
	}

	manager, err = NewTokenManager("0123456789abcdef0123456789abcdef", time.Millisecond)
	if err != nil {
		t.Fatalf("new token manager: %v", err)
	}
	token, _, err := manager.Issue(Actor{UserID: "u_1"})
	if err != nil {
		t.Fatalf("issue token: %v", err)
	}
	time.Sleep(2 * time.Millisecond)
	_, err = manager.Parse(token)
	if !errors.Is(err, ErrExpiredToken) {
		t.Fatalf("expected expired token got %v", err)
	}
}

func TestTokenManagerRejectsMalformedToken(t *testing.T) {
	manager, err := NewTokenManager("0123456789abcdef0123456789abcdef", time.Hour)
	if err != nil {
		t.Fatalf("new token manager: %v", err)
	}

	_, err = manager.Parse("invalid.token.payload")
	if !errors.Is(err, ErrInvalidToken) {
		t.Fatalf("expected invalid token got %v", err)
	}
}

func TestTokenManagerRejectsShortSecret(t *testing.T) {
	_, err := NewTokenManager("short-secret", time.Hour)
	if err == nil {
		t.Fatal("expected short secret to fail")
	}
}
