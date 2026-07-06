import type {
  ArtifactCatalog,
  ArtifactManifest,
  ArtifactRecord,
  ArtifactRelationship,
  FindArtifactsOptions,
} from "./types.js";

export interface CreateCatalogInput {
  id: string;
  name: string;
  artifacts?: ArtifactRecord[];
  manifests?: ArtifactManifest[];
  relationships?: ArtifactRelationship[];
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Create an artifact catalog.
 */
export function createCatalog(input: CreateCatalogInput): ArtifactCatalog {
  const now = new Date().toISOString();

  return {
    id: input.id,
    name: input.name,
    artifacts: input.artifacts ? [...input.artifacts] : [],
    manifests: input.manifests ? [...input.manifests] : [],
    relationships: input.relationships ? [...input.relationships] : [],
    createdAt: input.createdAt ?? now,
    updatedAt: input.updatedAt ?? now,
  };
}

/**
 * Find artifacts in a catalog matching optional filters.
 */
export function findArtifacts(
  catalog: ArtifactCatalog,
  options: FindArtifactsOptions = {},
): ArtifactRecord[] {
  return catalog.artifacts.filter((artifact) => {
    if (options.type !== undefined && artifact.type !== options.type) {
      return false;
    }

    if (options.status !== undefined && artifact.status !== options.status) {
      return false;
    }

    if (options.name !== undefined && !artifact.name.includes(options.name)) {
      return false;
    }

    if (options.repository !== undefined) {
      const repo = artifact.fingerprint.origin.repository;
      if (repo !== options.repository) {
        return false;
      }
    }

    if (options.label !== undefined) {
      const value = artifact.labels?.[options.label.key];
      if (value !== options.label.value) {
        return false;
      }
    }

    return true;
  });
}
