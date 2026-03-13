package httpserver

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"__GO_MODULE__/pkg/config"
)

func testConfig() config.Config {
	return config.Config{
		ProjectName:                    "Example",
		APIPort:                        "8080",
		AuthSecret:                     "0123456789abcdef0123456789abcdef",
		AuthAccessTokenTTL:             time.Hour,
		AuthBootstrapAdminEmail:        "admin@example.com",
		AuthBootstrapAdminPasswordHash: "$2a$10$5H52NBKPDThHiip95dqCVuGaqRfcaRwHiOq2b7TanMhjFh3GjMlrq",
	}
}

func newHandler(t *testing.T) http.Handler {
	t.Helper()
	h, err := New(testConfig())
	if err != nil {
		t.Fatalf("new handler: %v", err)
	}
	return h
}

func loginToken(t *testing.T, h http.Handler) string {
	t.Helper()
	payload := []byte(`{"email":"admin@example.com","password":"change-me-now"}`)
	req := httptest.NewRequest(http.MethodPost, "/v1/auth/login", bytes.NewReader(payload))
	rr := httptest.NewRecorder()
	h.ServeHTTP(rr, req)
	if rr.Code != http.StatusOK {
		t.Fatalf("expected login 200 got %d body=%s", rr.Code, rr.Body.String())
	}
	var response struct {
		Data struct {
			AccessToken string `json:"access_token"`
		} `json:"data"`
	}
	if err := json.Unmarshal(rr.Body.Bytes(), &response); err != nil {
		t.Fatalf("decode login response: %v", err)
	}
	return response.Data.AccessToken
}

func TestHealth(t *testing.T) {
	h := newHandler(t)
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

func TestLoginRejectsBadCredentials(t *testing.T) {
	h := newHandler(t)
	payload := []byte(`{"email":"admin@example.com","password":"wrong"}`)
	req := httptest.NewRequest(http.MethodPost, "/v1/auth/login", bytes.NewReader(payload))
	rr := httptest.NewRecorder()

	h.ServeHTTP(rr, req)

	if rr.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 got %d", rr.Code)
	}
}

func TestLoginRejectsInvalidJSON(t *testing.T) {
	h := newHandler(t)
	req := httptest.NewRequest(http.MethodPost, "/v1/auth/login", bytes.NewBufferString("{"))
	rr := httptest.NewRecorder()

	h.ServeHTTP(rr, req)

	if rr.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 got %d", rr.Code)
	}
}

func TestProtectedRoutesRejectMissingAuth(t *testing.T) {
	h := newHandler(t)

	for _, path := range []string{"/v1/auth/me", "/v1/admin/status"} {
		req := httptest.NewRequest(http.MethodGet, path, nil)
		rr := httptest.NewRecorder()
		h.ServeHTTP(rr, req)
		if rr.Code != http.StatusUnauthorized {
			t.Fatalf("expected %s to return 401 got %d", path, rr.Code)
		}
	}
}

func TestAuthMeAndAdminStatus(t *testing.T) {
	h := newHandler(t)
	token := loginToken(t, h)

	meReq := httptest.NewRequest(http.MethodGet, "/v1/auth/me", nil)
	meReq.Header.Set("Authorization", "Bearer "+token)
	meRes := httptest.NewRecorder()
	h.ServeHTTP(meRes, meReq)
	if meRes.Code != http.StatusOK {
		t.Fatalf("expected /v1/auth/me to return 200 got %d", meRes.Code)
	}

	adminReq := httptest.NewRequest(http.MethodGet, "/v1/admin/status", nil)
	adminReq.Header.Set("Authorization", "Bearer "+token)
	adminRes := httptest.NewRecorder()
	h.ServeHTTP(adminRes, adminReq)
	if adminRes.Code != http.StatusOK {
		t.Fatalf("expected /v1/admin/status to return 200 got %d", adminRes.Code)
	}
	if !strings.Contains(adminRes.Body.String(), `"role":"admin"`) {
		t.Fatalf("unexpected body: %s", adminRes.Body.String())
	}
}

func TestMethodNotAllowed(t *testing.T) {
	h := newHandler(t)

	tests := []struct {
		method string
		path   string
	}{
		{method: http.MethodGet, path: "/v1/auth/login"},
		{method: http.MethodPost, path: "/v1/auth/me"},
		{method: http.MethodPost, path: "/v1/admin/status"},
	}

	for _, tc := range tests {
		req := httptest.NewRequest(tc.method, tc.path, nil)
		if tc.path != "/v1/auth/login" {
			req.Header.Set("Authorization", "Bearer "+loginToken(t, h))
		}
		rr := httptest.NewRecorder()
		h.ServeHTTP(rr, req)
		if rr.Code != http.StatusMethodNotAllowed {
			t.Fatalf("expected %s %s to return 405 got %d", tc.method, tc.path, rr.Code)
		}
	}
}
