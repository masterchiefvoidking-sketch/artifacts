# Artifact Model

The artifact model defines the canonical structure for representing software artifacts in the personal digital ecosystem.

## ArtifactRecord

The primary entity. Every artifact has exactly one record.

```typescript
interface ArtifactRecord {
  id: string;              // Unique identifier
  name: string;            // Human-readable name
  type: ArtifactType;      // Classification
  status: ArtifactStatus;  // Lifecycle state
  fingerprint: ArtifactFingerprint;
  labels?: Record<string, string>;
  description?: string;
  createdAt: string;       // ISO 8601
  updatedAt: string;       // ISO 8601
}
```

### Identity rules

- `id` must be globally unique within a catalog
- `id` is immutable once created
- `name` may change; `id` must not

### Labels

Labels are key-value metadata for filtering and organization. They are not part of identity — two artifacts with identical fingerprints but different labels are still distinct records.

## ArtifactManifest

A manifest groups artifact references under a versioned name.

```typescript
interface ArtifactManifest {
  id: string;
  name: string;
  version: string;
  artifacts: string[];     // ArtifactRecord IDs
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, string>;
}
```

Manifests do not embed artifact data — they reference artifact IDs. Resolution happens at catalog query time.

## Design principles

1. **Metadata only** — records describe artifacts; they do not contain artifact content
2. **Immutable fingerprints** — once set, hash values should not change for a given artifact version
3. **Explicit lifecycle** — status transitions are recorded, not inferred
4. **Origin traceability** — every fingerprint links back to repository, build, and package origins when available

## Produced types

| Type | Module | Function |
|------|--------|----------|
| `ArtifactRecord` | `artifact.ts` | `createArtifact()` |
| `ArtifactManifest` | `manifest.ts` | `createManifest()` |
| `ArtifactFingerprint` | `fingerprint.ts` | `createFingerprint()` |
| `ArtifactRelationship` | `relationship.ts` | `createRelationship()` |
| `ArtifactCatalog` | `catalog.ts` | `createCatalog()` |
| `ArtifactHealth` | `health.ts` | `calculateArtifactHealth()` |
