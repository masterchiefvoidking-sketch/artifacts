# Catalog

The catalog is the central index for artifacts, manifests, and relationships within a scope.

## Structure

```typescript
interface ArtifactCatalog {
  id: string;
  name: string;
  artifacts: ArtifactRecord[];
  manifests: ArtifactManifest[];
  relationships: ArtifactRelationship[];
  createdAt: string;
  updatedAt: string;
}
```

## Operations

### createCatalog

Creates a new in-memory catalog. All collections default to empty arrays.

```typescript
const catalog = createCatalog({
  id: "cat-main",
  name: "main-catalog",
  artifacts: [artifact1, artifact2],
});
```

### findArtifacts

Query artifacts with optional filters:

```typescript
interface FindArtifactsOptions {
  type?: ArtifactType;
  status?: ArtifactStatus;
  label?: { key: string; value: string };
  name?: string;           // substring match
  repository?: string;     // exact origin match
}
```

All provided filters are AND-combined. Omitting filters returns all artifacts.

## Catalog scopes

A catalog represents a bounded collection — typically one per repository, environment, or engineering workspace. Multiple catalogs may exist; cross-catalog queries are not supported in v0.1.

## Indexing

v0.1 uses linear scan for queries. Future versions may add indexed lookups when integrated with `storage` or `registry` providers.

## Manifest resolution

To resolve a manifest's artifacts:

```typescript
const manifest = catalog.manifests.find(m => m.id === "man-1");
const resolved = manifest?.artifacts
  .map(id => catalog.artifacts.find(a => a.id === id))
  .filter(Boolean);
```

A dedicated `resolveManifest()` function may be added in a future version.

## Relationship traversal

Relationships are stored flat. Graph traversal (ancestors, descendants) is a future capability.
