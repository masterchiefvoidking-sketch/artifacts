import { describe, expect, it } from "vitest";
import { createArtifact } from "../src/artifact.js";
import { createFingerprint } from "../src/fingerprint.js";
import { compareArtifacts, validateArtifact } from "../src/validate.js";

function makeValidArtifact(id = "art-1") {
  return createArtifact({
    id,
    name: "test-artifact",
    type: "binary",
    status: "built",
    fingerprint: createFingerprint({
      sha256: "a".repeat(64),
      size: 1024,
      version: "1.0.0",
    }),
  });
}

describe("validateArtifact", () => {
  it("validates a correct artifact", () => {
    const result = validateArtifact(makeValidArtifact());

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects invalid id and hash format", () => {
    const artifact = createArtifact({
      id: "",
      name: "bad",
      type: "binary",
      fingerprint: createFingerprint({ sha256: "not-a-hash" }),
    });

    const result = validateArtifact(artifact);

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("warns when fingerprint is incomplete", () => {
    const artifact = createArtifact({
      id: "art-warn",
      name: "warn",
      type: "source",
      fingerprint: createFingerprint(),
    });

    const result = validateArtifact(artifact);

    expect(result.valid).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
  });
});

describe("compareArtifacts", () => {
  it("reports equal artifacts", () => {
    const left = makeValidArtifact();
    const right = makeValidArtifact();

    expect(compareArtifacts(left, right).equal).toBe(true);
  });

  it("reports differences", () => {
    const left = makeValidArtifact("art-left");
    const right = makeValidArtifact("art-right");

    const result = compareArtifacts(left, right);

    expect(result.equal).toBe(false);
    expect(result.differences.some((d) => d.startsWith("id:"))).toBe(true);
  });
});
