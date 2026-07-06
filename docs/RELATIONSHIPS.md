# Relationships

Relationships model connections between artifacts — lineage, containment, dependencies, and replacements.

## Model

```typescript
type ArtifactRelationshipKind =
  | "derived-from"    // target is an ancestor (build input)
  | "contains"        // source contains target
  | "depends-on"      // source requires target
  | "replaces"        // source supersedes target
  | "related-to";     // general association

interface ArtifactRelationship {
  id: string;
  sourceId: string;
  targetId: string;
  kind: ArtifactRelationshipKind;
  createdAt: string;
  metadata?: Record<string, string>;
}
```

## Relationship kinds

| Kind | Direction | Example |
|------|-----------|---------|
| `derived-from` | source ← target | binary derived-from source tarball |
| `contains` | source ⊃ target | archive contains binary |
| `depends-on` | source → target | installer depends-on library |
| `replaces` | source ⊃ target | v2.0 replaces v1.0 |
| `related-to` | source ↔ target | report related-to binary |

## Usage

```typescript
const rel = createRelationship({
  id: "rel-binary-from-source",
  sourceId: "art-myapp-binary-1.0.0",
  targetId: "art-myapp-source-1.0.0",
  kind: "derived-from",
  metadata: { buildId: "build-42" },
});
```

## Validation

v0.1 does not validate that `sourceId` and `targetId` exist in a catalog. Callers should verify references before persisting.

## Graph queries

Future versions may provide:

- `getAncestors(artifactId)` — transitive `derived-from` chain
- `getDescendants(artifactId)` — reverse lineage
- `getDependencies(artifactId)` — transitive `depends-on` closure

## Integration

| Kind | Typical source |
|------|---------------|
| `derived-from` | build |
| `contains` | packages |
| `depends-on` | packages, deployment |
| `replaces` | releases |
| `related-to` | qualification, engineering |
