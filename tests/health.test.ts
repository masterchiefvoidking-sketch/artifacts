import { describe, expect, it } from "vitest";
import { createArtifact } from "../src/artifact.js";
import { calculateArtifactHealth, summarizeArtifact } from "../src/health.js";
import { createFingerprint } from "../src/fingerprint.js";

describe("calculateArtifactHealth", () => {
  it("reports healthy for a complete artifact", () => {
    const artifact = createArtifact({
      id: "art-1",
      name: "complete",
      type: "binary",
      status: "validated",
      fingerprint: createFingerprint({
        sha256: "e".repeat(64),
        size: 512,
        version: "1.0.0",
      }),
    });

    const health = calculateArtifactHealth(artifact);

    expect(health.level).toBe("healthy");
    expect(health.score).toBe(100);
    expect(health.issues).toHaveLength(0);
  });

  it("reports warnings for incomplete fingerprint", () => {
    const artifact = createArtifact({
      id: "art-2",
      name: "incomplete",
      type: "source",
      fingerprint: createFingerprint(),
    });

    const health = calculateArtifactHealth(artifact);

    expect(health.level).toBe("warning");
    expect(health.issues.length).toBeGreaterThan(0);
  });

  it("reports critical for invalid artifact", () => {
    const artifact = createArtifact({
      id: "",
      name: "",
      type: "binary",
      fingerprint: createFingerprint(),
    });

    const health = calculateArtifactHealth(artifact);

    expect(health.level).toBe("critical");
    expect(health.score).toBeLessThan(100);
  });
});

describe("summarizeArtifact", () => {
  it("produces a summary with optional health", () => {
    const artifact = createArtifact({
      id: "art-3",
      name: "summary-test",
      type: "package",
      status: "packaged",
      fingerprint: createFingerprint({
        sha256: "f".repeat(64),
        size: 2048,
        version: "3.0.0",
      }),
      labels: { team: "platform" },
    });

    const health = calculateArtifactHealth(artifact);
    const summary = summarizeArtifact(artifact, health);

    expect(summary.id).toBe("art-3");
    expect(summary.version).toBe("3.0.0");
    expect(summary.fingerprintPresent).toBe(true);
    expect(summary.labelCount).toBe(1);
    expect(summary.healthLevel).toBe("healthy");
  });
});
