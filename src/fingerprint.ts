import type { ArtifactFingerprint, ArtifactOrigin } from "./types.js";

export interface CreateFingerprintInput {
  createdAt?: string;
  origin?: ArtifactOrigin;
  sha256?: string;
  sha512?: string;
  size?: number;
  version?: string;
  metadata?: Record<string, string>;
}

/**
 * Create a fingerprint model. Does not compute hashes — only records provided values.
 */
export function createFingerprint(input: CreateFingerprintInput = {}): ArtifactFingerprint {
  const now = new Date().toISOString();

  return {
    createdAt: input.createdAt ?? now,
    origin: input.origin ? { ...input.origin } : {},
    ...(input.sha256 !== undefined ? { sha256: input.sha256 } : {}),
    ...(input.sha512 !== undefined ? { sha512: input.sha512 } : {}),
    ...(input.size !== undefined ? { size: input.size } : {}),
    ...(input.version !== undefined ? { version: input.version } : {}),
    ...(input.metadata !== undefined ? { metadata: { ...input.metadata } } : {}),
  };
}
