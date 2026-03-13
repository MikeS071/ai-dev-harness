package httpserver

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"

	"__GO_MODULE__/pkg/auth"
	"__GO_MODULE__/pkg/config"
)

type loginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

func New(cfg config.Config) (http.Handler, error) {
	authService, err := auth.NewService(auth.BootstrapConfig{
		AdminEmail:        cfg.AuthBootstrapAdminEmail,
		AdminPasswordHash: cfg.AuthBootstrapAdminPasswordHash,
		TokenSecret:       cfg.AuthSecret,
		AccessTokenTTL:    cfg.AuthAccessTokenTTL,
	})
	if err != nil {
		return nil, err
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		_, _ = fmt.Fprintf(w, "OK - %s API healthy", cfg.ProjectName)
	})
	mux.HandleFunc("/v1/health", func(w http.ResponseWriter, _ *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": cfg.ProjectName + "-api"})
	})
	mux.HandleFunc("/v1/auth/login", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			w.Header().Set("Allow", http.MethodPost)
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}

		var input loginRequest
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&input); err != nil {
			writeJSON(w, http.StatusBadRequest, map[string]any{"error": map[string]string{"code": "invalid_json", "message": "request body must be valid JSON"}})
			return
		}

		response, err := authService.Login(input.Email, input.Password)
		if err != nil {
			if errors.Is(err, auth.ErrInvalidCredentials) {
				writeJSON(w, http.StatusUnauthorized, map[string]any{"error": map[string]string{"code": "invalid_credentials", "message": "email or password is incorrect"}})
				return
			}
			writeJSON(w, http.StatusInternalServerError, map[string]any{"error": map[string]string{"code": "internal_error", "message": "login failed"}})
			return
		}

		writeJSON(w, http.StatusOK, map[string]any{"data": response})
	})

	withAuth := func(next http.Handler) http.Handler { return auth.Middleware(authService, next) }

	mux.Handle("/v1/auth/me", withAuth(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			w.Header().Set("Allow", http.MethodGet)
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		actor, _ := auth.FromContext(r.Context())
		writeJSON(w, http.StatusOK, map[string]any{"data": actor})
	})))

	mux.Handle("/v1/admin/status", withAuth(auth.RequireRole("admin", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			w.Header().Set("Allow", http.MethodGet)
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		actor, _ := auth.FromContext(r.Context())
		writeJSON(w, http.StatusOK, map[string]any{"data": map[string]string{"status": "ok", "role": actor.Role, "user_id": actor.UserID, "email": actor.Email}})
	}))))

	return mux, nil
}

func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}
