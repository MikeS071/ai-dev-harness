# Migration Plan

- keep schema changes incremental
- prefer forward fixes over destructive rollback
- separate heavy backfills from schema migrations
- verify migration impact before production rollout
- add naming conventions before the first real migration lands
