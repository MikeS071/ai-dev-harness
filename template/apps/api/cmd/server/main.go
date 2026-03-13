package main

import (
	"log"
	"net/http"

	"__GO_MODULE__/apps/api/internal/httpserver"
	"__GO_MODULE__/pkg/config"
)

func main() {
	cfg := config.Load()
	handler, err := httpserver.New(cfg)
	if err != nil {
		log.Fatal(err)
	}

	addr := ":" + cfg.APIPort
	log.Printf("starting %s API on %s", cfg.ProjectName, addr)
	if err := http.ListenAndServe(addr, handler); err != nil {
		log.Fatal(err)
	}
}
