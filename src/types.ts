/**
 * Canonical artifact type identifiers.
 */
export type ArtifactType =
  | "binary"
  | "archive"
  | "package"
  | "container-image"
  | "documentation"
  | "website"
  | "report"
  | "installer"
  | "library"
  | "source"
  | "custom";

/**
 * Lifecycle status for an artifact throughout its existence.
 */
export type ArtifactStatus =
  | "planned"
  | "building"
  | "built"
  | "validated"
  | "packaged"
  | "released"
  | "deployed"
  | "deprecated"
  | "archived";

/**
 * Origin references linking an artifact to upstream engineering machines.
 */
export interface ArtifactOrigin {
  repository?: string;
  build?: string;
  package?: string;
}

/**
 * Fingerprint model — represents identity metadata without computing hashes.
 */
export interface ArtifactFingerprint {
  sha256?: string;
  sha512?: string;
  size?: number;
  createdAt: string;
  origin: ArtifactOrigin;
  version?: string;
  metadata?: Record<string, string>;
}

/**
 * Core artifact record — identity, lifecycle, and metadata.
 */
export interface ArtifactRecord {
  id: string;
  name: string;
  type: ArtifactType;
  status: ArtifactStatus;
  fingerprint: ArtifactFingerprint;
  labels?: Record<string, string>;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Manifest describing a collection of related artifacts.
 */
export interface ArtifactManifest {
  id: string;
  name: string;
  version: string;
  artifacts: string[];
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, string>;
}

/**
 * Relationship between two artifacts.
 */
export type ArtifactRelationshipKind =
  | "derived-from"
  | "contains"
  | "depends-on"
  | "replaces"
  | "related-to";

export interface ArtifactRelationship {
  id: string;
  sourceId: string;
  targetId: string;
  kind: ArtifactRelationshipKind;
  createdAt: string;
  metadata?: Record<string, string>;
}

/**
 * Catalog of artifacts with lookup indexes.
 */
export interface ArtifactCatalog {
  id: string;
  name: string;
  artifacts: ArtifactRecord[];
  manifests: ArtifactManifest[];
  relationships: ArtifactRelationship[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Health assessment for an artifact.
 */
export type ArtifactHealthLevel = "healthy" | "warning" | "critical" | "unknown";

export interface ArtifactHealthIssue {
  code: string;
  message: string;
  severity: ArtifactHealthLevel;
}

export interface ArtifactHealth {
  artifactId: string;
  level: ArtifactHealthLevel;
  score: number;
  issues: ArtifactHealthIssue[];
  assessedAt: string;
}

/**
 * Summary view of an artifact for reporting.
 */
export interface ArtifactSummary {
  id: string;
  name: string;
  type: ArtifactType;
  status: ArtifactStatus;
  version?: string;
  fingerprintPresent: boolean;
  labelCount: number;
  healthLevel?: ArtifactHealthLevel;
}

/**
 * Validation result for artifact records.
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Comparison result between two artifacts.
 */
export interface ComparisonResult {
  equal: boolean;
  differences: string[];
}

/**
 * Options for finding artifacts in a catalog.
 */
export interface FindArtifactsOptions {
  type?: ArtifactType;
  status?: ArtifactStatus;
  label?: { key: string; value: string };
  name?: string;
  repository?: string;
}
