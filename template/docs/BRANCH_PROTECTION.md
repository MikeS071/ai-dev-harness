# Branch Protection

Recommended defaults for `main`:
- require pull requests before merging
- require at least one approval
- require code owner review when `CODEOWNERS` is present
- require conversation resolution
- require passing status checks, especially `build-and-check`
- disallow force pushes and branch deletion

Starter command:

```bash
./scripts/configure-github-repo.sh your-org/your-repo
```

Optional secrets can be uploaded at the same time:

```bash
BOOTSTRAP_SECRET_OPENAI_API_KEY=... ./scripts/configure-github-repo.sh your-org/your-repo
```
