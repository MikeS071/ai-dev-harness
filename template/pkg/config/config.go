package config

import (
	"os"
	"time"
)

type Config struct {
	ProjectName                    string
	APIPort                        string
	AuthSecret                     string
	AuthAccessTokenTTL             time.Duration
	AuthBootstrapAdminEmail        string
	AuthBootstrapAdminPasswordHash string
}

func Load() Config {
	return Config{
		ProjectName:                    getenv("PROJECT_NAME", "__PROJECT_NAME__"),
		APIPort:                        getenv("API_PORT", "8080"),
		AuthSecret:                     getenv("AUTH_SECRET", "replace-this-local-dev-secret-change-in-prod"),
		AuthAccessTokenTTL:             mustDuration(getenv("AUTH_ACCESS_TOKEN_TTL", "24h"), 24*time.Hour),
		AuthBootstrapAdminEmail:        getenv("AUTH_BOOTSTRAP_ADMIN_EMAIL", "admin@example.com"),
		AuthBootstrapAdminPasswordHash: getenv("AUTH_BOOTSTRAP_ADMIN_PASSWORD_HASH", "$2a$10$5H52NBKPDThHiip95dqCVuGaqRfcaRwHiOq2b7TanMhjFh3GjMlrq"),
	}
}

func getenv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

func mustDuration(raw string, fallback time.Duration) time.Duration {
	value, err := time.ParseDuration(raw)
	if err != nil {
		return fallback
	}
	return value
}
