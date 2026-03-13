package config

import "os"

type Config struct {
	ProjectName string
	APIPort     string
}

func Load() Config {
	return Config{
		ProjectName: getenv("PROJECT_NAME", "__PROJECT_NAME__"),
		APIPort:     getenv("API_PORT", "8080"),
	}
}

func getenv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}
