# DB Schema Draft

## Principles
- keep tenant or workspace scoping explicit where relevant
- keep large blobs outside PostgreSQL
- add read models only when justified by access patterns
- separate durable identity records from ephemeral access tokens

## Initial tables
- `app_users`
- `user_sessions`
- `workspaces`
- `resources`

## Starter intent
The initial migration demonstrates:
- a user table with a password hash column
- a session table ready for refresh-token or session revocation work
- workspace and resource tables for the first product slice

See `migrations/001_initial_schema.up.sql` for the first real schema example.
