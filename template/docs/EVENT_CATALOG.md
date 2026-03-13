# Event Catalog

## Event envelope
Every event should include:
- event_id
- entity_type
- entity_id
- event_type
- correlation_id
- actor_id
- occurred_at
- payload

## Placeholder event families
- resource.*
- job.*
- integration.*
- audit.*

## Example progression
resource.created
job.queued
job.started
job.completed
