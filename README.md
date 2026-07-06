# artifacts

Canonical artifact management machine for the personal digital ecosystem.

**artifacts** models, tracks, validates, catalogs, and reports on software build artifacts. It understands artifacts — their identity, lifecycle, fingerprints, relationships, and health — without building, storing, deploying, or publishing them.

## What artifacts is

- An **engineering machine** that defines canonical types for artifact identity and metadata
- A **validation layer** for artifact records, fingerprints, and manifests
- A **catalog system** for finding and organizing artifacts across repositories
- A **relationship model** for tracing lineage between artifacts
- A **health reporter** that assesses completeness and validity of artifact metadata

## What artifacts is not

| artifacts is NOT | That belongs to |
|----------------|-----------------|
| Build system | `build` |
| Package manager | `packages` |
| Binary storage | `storage` |
| Deployment platform | `deployment` |
| Release system | `releases` |
| Artifact repository server | `registry` |

artifacts does not compute hashes, store binaries, trigger builds, or push to registries. It records and validates the metadata that other machines produce.

## How artifacts relates to other repositories

```
identity ──► artifacts ◄── contracts
                │
    ┌───────────┼───────────┐
    ▼           ▼           ▼
  build      packages   deployment
    │           │           │
    └───────────┼───────────┘
                ▼
            releases
                │
                ▼
         qualification
```

**Consumes metadata from:** identity, contracts, repositories, build, packages, deployment, releases, qualification

**Produces:** ArtifactRecord, ArtifactManifest, ArtifactFingerprint, ArtifactRelationship, ArtifactCatalog, ArtifactHealth

**Future integrations:** storage, registry, workbench, engineering, provider-s3, provider-github, provider-local

## Example usage

```typescript
import {
  createArtifact,
  createFingerprint,
  createManifest,
  createCatalog,
  createRelationship,
  validateArtifact,
  compareArtifacts,
  findArtifacts,
  calculateArtifactHealth,
  summarizeArtifact,
} from "artifacts";

// Record a fingerprint (hashes provided by build machine, not computed here)
const fingerprint = createFingerprint({
  sha256: "abc123...",
  size: 1048576,
  version: "1.2.0",
  origin: {
    repository: "repos/my-app",
    build: "build-2024-001",
    package: "pkg-my-app-1.2.0",
  },
});

// Create an artifact record
const artifact = createArtifact({
  id: "art-my-app-binary-1.2.0",
  name: "my-app-binary",
  type: "binary",
  status: "built",
  fingerprint,
  labels: { platform: "linux-amd64" },
});

// Validate before cataloging
const validation = validateArtifact(artifact);
if (!validation.valid) {
  console.error(validation.errors);
}

// Catalog and find artifacts
const catalog = createCatalog({
  id: "cat-main",
  name: "main-catalog",
  artifacts: [artifact],
});

const binaries = findArtifacts(catalog, { type: "binary", status: "built" });

// Assess health and summarize
const health = calculateArtifactHealth(artifact);
const summary = summarizeArtifact(artifact, health);

// Group artifacts into a manifest
const manifest = createManifest({
  id: "man-release-1.2.0",
  name: "my-app-release",
  version: "1.2.0",
  artifacts: [artifact.id],
});

// Trace lineage
const relationship = createRelationship({
  id: "rel-1",
  sourceId: artifact.id,
  targetId: "art-source-tarball",
  kind: "derived-from",
});
```

## Core types

| Type | Purpose |
|------|---------|
| `ArtifactRecord` | Canonical identity and lifecycle state |
| `ArtifactFingerprint` | Content identity metadata (hashes, size, origin) |
| `ArtifactManifest` | Versioned collection of artifact references |
| `ArtifactRelationship` | Lineage and dependency links |
| `ArtifactCatalog` | Searchable registry of artifacts |
| `ArtifactHealth` | Validity and completeness assessment |

See [docs/](./docs/) for detailed specifications.

## Current limitations

- **No hash computation** — fingerprints record provided values only
- **No persistence** — catalogs exist in memory; storage integration is future work
- **No network I/O** — no cloud dependencies or remote registry access
- **No binary inspection** — cannot read files or verify content against fingerprints
- **In-memory catalog only** — no indexing, pagination, or large-scale query optimization

## Development

```bash
npm install
npm test
npm run build
npm run typecheck
npm run lint
npm audit
```

## Documentation

- [ARTIFACT_MODEL.md](./docs/ARTIFACT_MODEL.md) — core data model
- [ARTIFACT_TYPES.md](./docs/ARTIFACT_TYPES.md) — supported artifact types
- [FINGERPRINTS.md](./docs/FINGERPRINTS.md) — fingerprint specification
- [LIFECYCLE.md](./docs/LIFECYCLE.md) — lifecycle states
- [CATALOG.md](./docs/CATALOG.md) — catalog operations
- [RELATIONSHIPS.md](./docs/RELATIONSHIPS.md) — relationship model
- [NON_GOALS.md](./docs/NON_GOALS.md) — explicit exclusions
- [DECISIONS.md](./docs/DECISIONS.md) — architectural decisions
