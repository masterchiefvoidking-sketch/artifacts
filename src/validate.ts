import type { ArtifactRecord, ComparisonResult, ValidationResult } from "./types.js";

const ARTIFACT_TYPES = new Set([
  "binary",
  "archive",
  "package",
  "container-image",
  "documentation",
  "website",
  "report",
  "installer",
  "library",
  "source",
  "custom",
]);

const ARTIFACT_STATUSES = new Set([
  "planned",
  "building",
  "built",
  "validated",
  "packaged",
  "released",
  "deployed",
  "deprecated",
  "archived",
]);

const HEX_SHA256 = /^[a-f0-9]{64}$/i;
const HEX_SHA512 = /^[a-f0-9]{128}$/i;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Validate an artifact record against structural and semantic rules.
 */
export function validateArtifact(artifact: ArtifactRecord): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!isNonEmptyString(artifact.id)) {
    errors.push("id must be a non-empty string");
  }

  if (!isNonEmptyString(artifact.name)) {
    errors.push("name must be a non-empty string");
  }

  if (!ARTIFACT_TYPES.has(artifact.type)) {
    errors.push(`invalid artifact type: ${artifact.type}`);
  }

  if (!ARTIFACT_STATUSES.has(artifact.status)) {
    errors.push(`invalid artifact status: ${artifact.status}`);
  }

  if (!isNonEmptyString(artifact.createdAt)) {
    errors.push("createdAt must be a non-empty ISO timestamp");
  }

  if (!isNonEmptyString(artifact.updatedAt)) {
    errors.push("updatedAt must be a non-empty ISO timestamp");
  }

  const fp = artifact.fingerprint;

  if (!fp || !isNonEmptyString(fp.createdAt)) {
    errors.push("fingerprint.createdAt must be a non-empty ISO timestamp");
  }

  if (fp?.sha256 !== undefined && !HEX_SHA256.test(fp.sha256)) {
    errors.push("fingerprint.sha256 must be a 64-character hex string");
  }

  if (fp?.sha512 !== undefined && !HEX_SHA512.test(fp.sha512)) {
    errors.push("fingerprint.sha512 must be a 128-character hex string");
  }

  if (fp?.size !== undefined && (typeof fp.size !== "number" || fp.size < 0)) {
    errors.push("fingerprint.size must be a non-negative number");
  }

  if (!fp?.sha256 && !fp?.sha512) {
    warnings.push("fingerprint has no hash — identity may be incomplete");
  }

  if (fp?.size === undefined) {
    warnings.push("fingerprint has no size — content identity may be incomplete");
  }

  if (!fp?.version) {
    warnings.push("fingerprint has no version");
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Compare two artifacts for identity and metadata equality.
 */
export function compareArtifacts(
  left: ArtifactRecord,
  right: ArtifactRecord,
): ComparisonResult {
  const differences: string[] = [];

  if (left.id !== right.id) {
    differences.push(`id: ${left.id} !== ${right.id}`);
  }

  if (left.name !== right.name) {
    differences.push(`name: ${left.name} !== ${right.name}`);
  }

  if (left.type !== right.type) {
    differences.push(`type: ${left.type} !== ${right.type}`);
  }

  if (left.status !== right.status) {
    differences.push(`status: ${left.status} !== ${right.status}`);
  }

  const leftFp = left.fingerprint;
  const rightFp = right.fingerprint;

  if (leftFp.sha256 !== rightFp.sha256) {
    differences.push(
      `fingerprint.sha256: ${leftFp.sha256 ?? "(none)"} !== ${rightFp.sha256 ?? "(none)"}`,
    );
  }

  if (leftFp.sha512 !== rightFp.sha512) {
    differences.push(
      `fingerprint.sha512: ${leftFp.sha512 ?? "(none)"} !== ${rightFp.sha512 ?? "(none)"}`,
    );
  }

  if (leftFp.size !== rightFp.size) {
    differences.push(
      `fingerprint.size: ${leftFp.size ?? "(none)"} !== ${rightFp.size ?? "(none)"}`,
    );
  }

  if (leftFp.version !== rightFp.version) {
    differences.push(
      `fingerprint.version: ${leftFp.version ?? "(none)"} !== ${rightFp.version ?? "(none)"}`,
    );
  }

  return {
    equal: differences.length === 0,
    differences,
  };
}
