# DB Schema Draft

## Principles
- keep tenant or workspace scoping explicit where relevant
- keep large blobs outside PostgreSQL
- add read models only when justified by access patterns

## Initial tables
- `app_users`
- `workspaces`
- `resources`

See `migrations/001_initial_schema.up.sql` for the first real schema example.
