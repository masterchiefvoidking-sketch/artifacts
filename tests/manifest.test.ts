import { describe, expect, it } from "vitest";
import { createManifest } from "../src/manifest.js";

describe("createManifest", () => {
  it("creates a manifest with artifact references", () => {
    const manifest = createManifest({
      id: "man-1",
      name: "release-bundle",
      version: "1.0.0",
      artifacts: ["art-1", "art-2"],
      metadata: { channel: "stable" },
    });

    expect(manifest.id).toBe("man-1");
    expect(manifest.name).toBe("release-bundle");
    expect(manifest.version).toBe("1.0.0");
    expect(manifest.artifacts).toEqual(["art-1", "art-2"]);
    expect(manifest.metadata).toEqual({ channel: "stable" });
    expect(manifest.createdAt).toBeTruthy();
  });

  it("defaults to empty artifact list", () => {
    const manifest = createManifest({
      id: "man-2",
      name: "empty",
      version: "0.0.1",
    });

    expect(manifest.artifacts).toEqual([]);
  });
});
