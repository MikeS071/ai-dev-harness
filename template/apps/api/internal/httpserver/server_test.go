package httpserver

import (
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
)

func TestHealth(t *testing.T) {
	h := New("Example")
	req := httptest.NewRequest(http.MethodGet, "/health", nil)
	rr := httptest.NewRecorder()

	h.ServeHTTP(rr, req)

	if rr.Code != http.StatusOK {
		t.Fatalf("expected 200 got %d", rr.Code)
	}
	if !strings.Contains(rr.Body.String(), "Example API healthy") {
		t.Fatalf("unexpected body: %s", rr.Body.String())
	}
}

func TestAdminStatusRequiresAuth(t *testing.T) {
	h := New("Example")
	req := httptest.NewRequest(http.MethodGet, "/v1/admin/status", nil)
	rr := httptest.NewRecorder()

	h.ServeHTTP(rr, req)

	if rr.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 got %d", rr.Code)
	}
}

func TestAdminStatusWithAuth(t *testing.T) {
	_ = os.Setenv("AUTH_DEV_TOKEN", "dev-admin-token")
	h := New("Example")
	req := httptest.NewRequest(http.MethodGet, "/v1/admin/status", nil)
	req.Header.Set("Authorization", "Bearer dev-admin-token")
	rr := httptest.NewRecorder()

	h.ServeHTTP(rr, req)

	if rr.Code != http.StatusOK {
		t.Fatalf("expected 200 got %d", rr.Code)
	}
	if !strings.Contains(rr.Body.String(), `"role":"admin"`) {
		t.Fatalf("unexpected body: %s", rr.Body.String())
	}
}
