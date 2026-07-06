import type {
  ArtifactHealth,
  ArtifactHealthIssue,
  ArtifactHealthLevel,
  ArtifactRecord,
  ArtifactSummary,
} from "./types.js";
import { validateArtifact } from "./validate.js";

function scoreFromLevel(level: ArtifactHealthLevel): number {
  switch (level) {
    case "healthy":
      return 100;
    case "warning":
      return 70;
    case "critical":
      return 30;
    case "unknown":
      return 50;
  }
}

function worstLevel(levels: ArtifactHealthLevel[]): ArtifactHealthLevel {
  if (levels.includes("critical")) return "critical";
  if (levels.includes("warning")) return "warning";
  if (levels.includes("healthy")) return "healthy";
  return "unknown";
}

/**
 * Calculate health for an artifact based on validation and completeness.
 */
export function calculateArtifactHealth(artifact: ArtifactRecord): ArtifactHealth {
  const validation = validateArtifact(artifact);
  const issues: ArtifactHealthIssue[] = [];

  for (const error of validation.errors) {
    issues.push({
      code: "VALIDATION_ERROR",
      message: error,
      severity: "critical",
    });
  }

  for (const warning of validation.warnings) {
    issues.push({
      code: "VALIDATION_WARNING",
      message: warning,
      severity: "warning",
    });
  }

  if (artifact.status === "deprecated" || artifact.status === "archived") {
    issues.push({
      code: "LIFECYCLE_INACTIVE",
      message: `artifact status is ${artifact.status}`,
      severity: "warning",
    });
  }

  const severities = issues.map((issue) => issue.severity);
  const level: ArtifactHealthLevel = !validation.valid
    ? "critical"
    : issues.length === 0
      ? "healthy"
      : worstLevel(severities);
  const score =
    issues.length === 0
      ? 100
      : Math.max(0, scoreFromLevel(level) - issues.filter((i) => i.severity === "warning").length * 5);

  return {
    artifactId: artifact.id,
    level,
    score,
    issues,
    assessedAt: new Date().toISOString(),
  };
}

/**
 * Produce a concise summary of an artifact for reporting.
 */
export function summarizeArtifact(
  artifact: ArtifactRecord,
  health?: ArtifactHealth,
): ArtifactSummary {
  const fp = artifact.fingerprint;
  const fingerprintPresent = Boolean(fp.sha256 || fp.sha512 || fp.size !== undefined);

  return {
    id: artifact.id,
    name: artifact.name,
    type: artifact.type,
    status: artifact.status,
    ...(fp.version !== undefined ? { version: fp.version } : {}),
    fingerprintPresent,
    labelCount: artifact.labels ? Object.keys(artifact.labels).length : 0,
    ...(health !== undefined ? { healthLevel: health.level } : {}),
  };
}
