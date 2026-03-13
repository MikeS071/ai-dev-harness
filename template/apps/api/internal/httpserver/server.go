package httpserver

import (
	"fmt"
	"net/http"

	"__GO_MODULE__/pkg/auth"
)

func New(projectName string) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		_, _ = fmt.Fprintf(w, "OK - %s API healthy", projectName)
	})
	mux.HandleFunc("/v1/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		_, _ = fmt.Fprintf(w, `{"status":"ok","service":"%s-api"}`, projectName)
	})
	mux.Handle("/v1/admin/status", auth.Middleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		actor, _ := auth.FromContext(r.Context())
		_, _ = fmt.Fprintf(w, `{"status":"ok","role":"%s","user_id":"%s"}`, actor.Role, actor.UserID)
	})))
	return mux
}
