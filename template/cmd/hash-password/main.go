package main

import (
	"flag"
	"fmt"
	"log"

	"__GO_MODULE__/pkg/auth"
)

func main() {
	password := flag.String("password", "", "password to hash with bcrypt")
	flag.Parse()

	if *password == "" {
		log.Fatal("provide --password")
	}

	hash, err := auth.HashPassword(*password)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(hash)
}
