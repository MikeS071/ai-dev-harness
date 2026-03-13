# Policy Schema

## Suggested policy scopes
- organization
- workspace
- service
- environment

## Suggested policy sections
- approval
- execution
- retention
- security
- observability

## Example policy JSON
```json
{
  "scope": "workspace",
  "scope_id": "ws_default",
  "security": {
    "network_policy": "restricted"
  }
}
```
