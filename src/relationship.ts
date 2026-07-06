import type { ArtifactRelationship, ArtifactRelationshipKind } from "./types.js";

export interface CreateRelationshipInput {
  id: string;
  sourceId: string;
  targetId: string;
  kind: ArtifactRelationshipKind;
  createdAt?: string;
  metadata?: Record<string, string>;
}

/**
 * Create a relationship between two artifacts.
 */
export function createRelationship(input: CreateRelationshipInput): ArtifactRelationship {
  return {
    id: input.id,
    sourceId: input.sourceId,
    targetId: input.targetId,
    kind: input.kind,
    createdAt: input.createdAt ?? new Date().toISOString(),
    ...(input.metadata !== undefined ? { metadata: { ...input.metadata } } : {}),
  };
}
