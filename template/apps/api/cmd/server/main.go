package main

import (
	"log"
	"net/http"

	"__GO_MODULE__/apps/api/internal/httpserver"
	"__GO_MODULE__/pkg/config"
)

func main() {
	cfg := config.Load()
	addr := ":" + cfg.APIPort
	log.Printf("starting %s API on %s", cfg.ProjectName, addr)
	if err := http.ListenAndServe(addr, httpserver.New(cfg.ProjectName)); err != nil {
		log.Fatal(err)
	}
}
