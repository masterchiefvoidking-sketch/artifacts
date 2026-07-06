import type { ArtifactManifest } from "./types.js";

export interface CreateManifestInput {
  id: string;
  name: string;
  version: string;
  artifacts?: string[];
  createdAt?: string;
  updatedAt?: string;
  metadata?: Record<string, string>;
}

/**
 * Create an artifact manifest describing a versioned collection.
 */
export function createManifest(input: CreateManifestInput): ArtifactManifest {
  const now = new Date().toISOString();

  return {
    id: input.id,
    name: input.name,
    version: input.version,
    artifacts: input.artifacts ? [...input.artifacts] : [],
    createdAt: input.createdAt ?? now,
    updatedAt: input.updatedAt ?? now,
    ...(input.metadata !== undefined ? { metadata: { ...input.metadata } } : {}),
  };
}
