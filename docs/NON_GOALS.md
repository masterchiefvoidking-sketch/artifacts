# Non-Goals

Explicit boundaries for the artifacts engineering machine. If a capability is listed here, it belongs in another repository.

## artifacts will not

### Build artifacts
Building compiles, packages, or generates outputs. The `build` machine produces artifacts; artifacts records them.

### Store binary content
Binary storage requires blob stores, content-addressable systems, and retention policies. That is `storage` and `registry` territory.

### Deploy artifacts
Deployment targets environments, orchestrates rollouts, and manages runtime state. The `deployment` machine owns that.

### Publish packages
Package publishing involves registry protocols, authentication, and distribution. The `packages` machine handles that.

### Compute cryptographic hashes
Hash computation requires reading file content. artifacts models hash values provided by upstream machines. Hash computation may be delegated to `build` or `storage` providers.

### Serve as an artifact repository server
Nexus, Artifactory, OCI registries, and npm registries are infrastructure. `registry` integrates with them; artifacts understands the metadata they store.

### Manage releases
Release versioning, changelogs, and publication workflows belong to `releases`.

### Run qualification tests
Test execution and pass/fail determination belong to `qualification`. artifacts records the `validated` status that qualification produces.

### Provide a UI
artifacts is a library. `workbench` and `engineering` may provide interfaces.

### Depend on cloud services
No AWS, GCP, Azure, or SaaS dependencies. Provider integrations (`provider-s3`, `provider-github`, `provider-local`) are optional future adapters.

## Boundary examples

| Request | Response |
|---------|----------|
| "Upload this binary" | Use `storage` + record with `createArtifact()` |
| "Build and track" | Use `build` then `createArtifact()` |
| "Deploy to prod" | Use `deployment` then update status to `deployed` |
| "Compute SHA-256" | Use `build` or `storage`; pass result to `createFingerprint()` |
| "Search all registries" | Use `registry`; import results into `createCatalog()` |
