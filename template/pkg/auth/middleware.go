package auth

import (
	"context"
	"net/http"
	"os"
	"strings"
)

type contextKey string

const actorKey contextKey = "actor"

func Middleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := strings.TrimSpace(strings.TrimPrefix(r.Header.Get("Authorization"), "Bearer "))
		if token == "" || token != os.Getenv("AUTH_DEV_TOKEN") {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}

		actor := Actor{UserID: "dev-user", Role: "admin"}
		ctx := context.WithValue(r.Context(), actorKey, actor)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

func FromContext(ctx context.Context) (Actor, bool) {
	actor, ok := ctx.Value(actorKey).(Actor)
	return actor, ok
}
