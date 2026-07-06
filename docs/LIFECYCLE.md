# Lifecycle

Every artifact progresses through a defined lifecycle. Status is explicit and recorded on the `ArtifactRecord`.

## States

```
planned ──► building ──► built ──► validated ──► packaged ──► released ──► deployed
                                                                              │
                                                                              ▼
                                                                         deprecated
                                                                              │
                                                                              ▼
                                                                          archived
```

| Status | Meaning |
|--------|---------|
| `planned` | Artifact is anticipated but not yet produced |
| `building` | Build machine is actively producing the artifact |
| `built` | Build completed; artifact exists but is unvalidated |
| `validated` | Artifact passed qualification checks |
| `packaged` | Artifact wrapped into a distributable package |
| `released` | Artifact published via the releases machine |
| `deployed` | Artifact deployed to a target environment |
| `deprecated` | Artifact superseded; still traceable but not recommended |
| `archived` | Artifact retired from active use |

## Transition rules

artifacts records status but does not enforce transition rules in v0.1. Future versions may validate allowed transitions based on contracts from the `qualification` machine.

### Recommended transitions

| From | Allowed to |
|------|-----------|
| `planned` | `building` |
| `building` | `built`, `planned` (failure) |
| `built` | `validated`, `deprecated` |
| `validated` | `packaged`, `deprecated` |
| `packaged` | `released`, `deprecated` |
| `released` | `deployed`, `deprecated` |
| `deployed` | `deprecated`, `archived` |
| `deprecated` | `archived` |
| `archived` | (terminal) |

## Health impact

- `deprecated` and `archived` statuses trigger `LIFECYCLE_INACTIVE` warnings in health assessment
- Artifacts in `planned` or `building` may have incomplete fingerprints (expected)

## Integration points

| Transition | Triggered by |
|------------|-------------|
| `planned` → `building` | build |
| `building` → `built` | build |
| `built` → `validated` | qualification |
| `validated` → `packaged` | packages |
| `packaged` → `released` | releases |
| `released` → `deployed` | deployment |
