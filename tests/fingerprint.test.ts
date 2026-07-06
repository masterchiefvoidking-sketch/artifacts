import { describe, expect, it } from "vitest";
import { createFingerprint } from "../src/fingerprint.js";

describe("createFingerprint", () => {
  it("creates a fingerprint with defaults", () => {
    const fp = createFingerprint();

    expect(fp.createdAt).toBeTruthy();
    expect(fp.origin).toEqual({});
    expect(fp.sha256).toBeUndefined();
    expect(fp.sha512).toBeUndefined();
  });

  it("records provided hash and origin values without computing", () => {
    const fp = createFingerprint({
      sha256: "a".repeat(64),
      sha512: "b".repeat(128),
      size: 4096,
      version: "2.1.0",
      origin: {
        repository: "repos/my-app",
        build: "build-42",
        package: "pkg-7",
      },
      metadata: { format: "tar.gz" },
    });

    expect(fp.sha256).toBe("a".repeat(64));
    expect(fp.sha512).toBe("b".repeat(128));
    expect(fp.size).toBe(4096);
    expect(fp.version).toBe("2.1.0");
    expect(fp.origin.repository).toBe("repos/my-app");
    expect(fp.metadata).toEqual({ format: "tar.gz" });
  });
});
