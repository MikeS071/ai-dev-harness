package auth

import (
	"strings"
	"time"
)

type BootstrapConfig struct {
	AdminEmail        string
	AdminPasswordHash string
	TokenSecret       string
	AccessTokenTTL    time.Duration
}

type Service struct {
	bootstrap BootstrapConfig
	tokens    *TokenManager
}

type LoginResponse struct {
	AccessToken string `json:"access_token"`
	TokenType   string `json:"token_type"`
	ExpiresAt   string `json:"expires_at"`
	Actor       Actor  `json:"actor"`
}

func NewService(cfg BootstrapConfig) (*Service, error) {
	tokens, err := NewTokenManager(cfg.TokenSecret, cfg.AccessTokenTTL)
	if err != nil {
		return nil, err
	}
	return &Service{bootstrap: cfg, tokens: tokens}, nil
}

func (s *Service) Login(email string, password string) (LoginResponse, error) {
	if !strings.EqualFold(strings.TrimSpace(email), strings.TrimSpace(s.bootstrap.AdminEmail)) {
		return LoginResponse{}, ErrInvalidCredentials
	}
	if err := CheckPassword(s.bootstrap.AdminPasswordHash, password); err != nil {
		return LoginResponse{}, ErrInvalidCredentials
	}

	actor := Actor{
		UserID: "bootstrap-admin",
		Email:  strings.ToLower(strings.TrimSpace(email)),
		Role:   "admin",
	}
	accessToken, expiresAt, err := s.tokens.Issue(actor)
	if err != nil {
		return LoginResponse{}, err
	}

	return LoginResponse{
		AccessToken: accessToken,
		TokenType:   "Bearer",
		ExpiresAt:   expiresAt.Format(time.RFC3339),
		Actor:       actor,
	}, nil
}

func (s *Service) Authenticate(token string) (Actor, error) {
	return s.tokens.Parse(token)
}
