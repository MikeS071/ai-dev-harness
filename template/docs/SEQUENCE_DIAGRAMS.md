# Sequence Diagrams

## Basic request flow
Web -> API: request
API -> DB: read/write
API -> NATS: publish event
API -> Web: response

## Background job flow
API -> NATS: job.queued
Worker -> NATS: claim
Worker -> DB/Object Store: persist output
Worker -> NATS: job.completed
