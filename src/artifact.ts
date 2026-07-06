import type {
  ArtifactFingerprint,
  ArtifactRecord,
  ArtifactStatus,
  ArtifactType,
} from "./types.js";

export interface CreateArtifactInput {
  id: string;
  name: string;
  type: ArtifactType;
  status?: ArtifactStatus;
  fingerprint: ArtifactFingerprint;
  labels?: Record<string, string>;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Create a new artifact record with defaults applied.
 */
export function createArtifact(input: CreateArtifactInput): ArtifactRecord {
  const now = new Date().toISOString();

  return {
    id: input.id,
    name: input.name,
    type: input.type,
    status: input.status ?? "planned",
    fingerprint: input.fingerprint,
    ...(input.labels !== undefined ? { labels: { ...input.labels } } : {}),
    ...(input.description !== undefined ? { description: input.description } : {}),
    createdAt: input.createdAt ?? now,
    updatedAt: input.updatedAt ?? now,
  };
}
