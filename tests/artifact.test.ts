import { describe, expect, it } from "vitest";
import { createArtifact } from "../src/artifact.js";
import { createFingerprint } from "../src/fingerprint.js";

describe("createArtifact", () => {
  it("creates an artifact with defaults", () => {
    const fingerprint = createFingerprint({ version: "1.0.0" });
    const artifact = createArtifact({
      id: "art-1",
      name: "my-binary",
      type: "binary",
      fingerprint,
    });

    expect(artifact.id).toBe("art-1");
    expect(artifact.name).toBe("my-binary");
    expect(artifact.type).toBe("binary");
    expect(artifact.status).toBe("planned");
    expect(artifact.fingerprint.version).toBe("1.0.0");
    expect(artifact.createdAt).toBeTruthy();
    expect(artifact.updatedAt).toBeTruthy();
  });

  it("accepts custom status and labels", () => {
    const fingerprint = createFingerprint();
    const artifact = createArtifact({
      id: "art-2",
      name: "release-lib",
      type: "library",
      status: "released",
      fingerprint,
      labels: { env: "prod" },
      description: "A library artifact",
    });

    expect(artifact.status).toBe("released");
    expect(artifact.labels).toEqual({ env: "prod" });
    expect(artifact.description).toBe("A library artifact");
  });
});
