# Fingerprints

A fingerprint represents the content identity of an artifact without storing the content itself.

## Model

```typescript
interface ArtifactFingerprint {
  sha256?: string;         // 64-char hex
  sha512?: string;         // 128-char hex
  size?: number;           // bytes
  createdAt: string;       // ISO 8601
  origin: ArtifactOrigin;
  version?: string;
  metadata?: Record<string, string>;
}

interface ArtifactOrigin {
  repository?: string;     // origin repository reference
  build?: string;          // origin build reference
  package?: string;        // origin package reference
}
```

## Fields

### Hash values

- `sha256` and `sha512` store pre-computed hex digests
- **artifacts does not compute hashes** — the `build` machine or storage provider supplies them
- At least one hash is recommended for production artifacts (validation warns if missing)

### Size

- Byte count of the artifact content
- Must be non-negative when present

### Origin

Links the fingerprint back to upstream engineering machines:

| Field | Source machine | Example |
|-------|---------------|---------|
| `repository` | repositories | `repos/my-app` |
| `build` | build | `build-2024-07-06-001` |
| `package` | packages | `pkg-my-app-1.2.0` |

### Version

Semantic or build version string. Distinct from manifest version — this is the artifact's own version identifier.

### Metadata

Arbitrary string key-value pairs for format-specific data:

```typescript
metadata: {
  "content-type": "application/gzip",
  "compression": "gzip",
  "platform": "linux-amd64",
}
```

## Validation rules

| Field | Rule |
|-------|------|
| `sha256` | Must match `/^[a-f0-9]{64}$/i` when present |
| `sha512` | Must match `/^[a-f0-9]{128}$/i` when present |
| `size` | Must be `>= 0` when present |
| `createdAt` | Required, non-empty ISO timestamp |

## Comparison

`compareArtifacts()` compares `sha256`, `sha512`, `size`, and `version` for equality. Origin and metadata are not compared by default.

## Future work

- Hash computation integration via `build` machine callbacks
- Content verification against storage providers
- Multi-hash support (e.g., BLAKE3, MD5 for legacy)
