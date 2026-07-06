# Architectural Decisions

## ADR-001: Metadata-only model

**Status:** Accepted

artifacts stores metadata about artifacts, never artifact content. This keeps the machine lightweight, cloud-independent, and composable with storage providers.

## ADR-002: No hash computation in v0.1

**Status:** Accepted

Fingerprint hashes are modeled and validated but not computed. Hash computation requires file I/O and belongs to machines that have access to artifact content (`build`, `storage`). artifacts validates hash format when provided.

## ADR-003: In-memory catalog

**Status:** Accepted

v0.1 catalogs are in-memory data structures. Persistence, indexing, and query optimization will come through `storage` and `registry` integrations. This avoids premature infrastructure coupling.

## ADR-004: Explicit lifecycle status

**Status:** Accepted

Lifecycle state is a required field on every artifact, set explicitly by callers. artifacts does not infer status from timestamps or external events. This keeps the machine stateless and predictable.

## ADR-005: TypeScript with strict mode

**Status:** Accepted

TypeScript with `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes` ensures type safety for downstream consumers. No runtime dependencies beyond Node.js built-ins.

## ADR-006: No server, no UI

**Status:** Accepted

artifacts is a library consumed by other engineering machines. No HTTP server, CLI, or graphical interface in v0.1.

## ADR-007: Flat relationship storage

**Status:** Accepted

Relationships are stored as a flat list, not a graph database. Graph traversal utilities may be added later without changing the storage model.

## ADR-008: Validation warns, does not block

**Status:** Accepted

Incomplete fingerprints produce warnings, not errors. Early-lifecycle artifacts (`planned`, `building`) legitimately lack hashes. Only structural violations (empty id, invalid hash format) are errors.

## ADR-009: String-based origin references

**Status:** Accepted

Origin fields (`repository`, `build`, `package`) are opaque string references to other machines' entities. artifacts does not resolve or validate these references in v0.1.

## ADR-010: ESM-only module format

**Status:** Accepted

The package uses ES modules (`"type": "module"`) with NodeNext resolution. CommonJS is not supported.
