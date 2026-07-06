# Artifact Types

artifacts classifies software outputs into canonical types. Type affects validation rules, health assessment weighting, and catalog filtering.

## Supported types

| Type | Description | Examples |
|------|-------------|----------|
| `binary` | Compiled executable or raw binary output | `.exe`, ELF binary, WASM module |
| `archive` | Compressed collection of files | `.tar.gz`, `.zip`, `.7z` |
| `package` | Distributable package unit | npm tarball, wheel, gem |
| `container-image` | OCI or container image | Docker image, OCI artifact |
| `documentation` | Generated or authored docs | HTML docs, PDF manual |
| `website` | Deployable static site | SPA build output, Hugo site |
| `report` | Analysis or test report | coverage report, SBOM, audit log |
| `installer` | Platform installer | `.msi`, `.dmg`, `.deb` |
| `library` | Linkable or importable library | `.so`, `.dll`, `.a` |
| `source` | Source code snapshot | git archive, source tarball |
| `custom` | User-defined type not covered above | domain-specific outputs |

## Type selection guidelines

- Use the most specific type available
- Use `custom` only when no standard type applies; add a `labels.type-detail` for specificity
- Type does not imply storage format — that belongs in fingerprint metadata

## Type and lifecycle

All types share the same lifecycle states (see [LIFECYCLE.md](./LIFECYCLE.md)). Type-specific validation may be added in future versions.

## Validation

`validateArtifact()` checks that `type` is one of the supported values. Unknown types are rejected at validation time.
