import { describe, expect, it } from "vitest";
import { createArtifact } from "../src/artifact.js";
import { createCatalog, findArtifacts } from "../src/catalog.js";
import { createFingerprint } from "../src/fingerprint.js";

function makeArtifact(
  id: string,
  overrides: {
    name?: string;
    type?: Parameters<typeof createArtifact>[0]["type"];
    status?: Parameters<typeof createArtifact>[0]["status"];
    fingerprint?: Parameters<typeof createArtifact>[0]["fingerprint"];
    labels?: Record<string, string>;
  } = {},
) {
  const input: Parameters<typeof createArtifact>[0] = {
    id,
    name: overrides.name ?? id,
    type: overrides.type ?? "binary",
    fingerprint:
      overrides.fingerprint ??
      createFingerprint({
        origin: { repository: "repos/app" },
        version: "1.0.0",
        sha256: "c".repeat(64),
        size: 100,
      }),
  };

  if (overrides.status !== undefined) {
    input.status = overrides.status;
  }

  if (overrides.labels !== undefined) {
    input.labels = overrides.labels;
  }

  return createArtifact(input);
}

describe("createCatalog", () => {
  it("creates an empty catalog", () => {
    const catalog = createCatalog({ id: "cat-1", name: "main" });

    expect(catalog.id).toBe("cat-1");
    expect(catalog.artifacts).toEqual([]);
    expect(catalog.manifests).toEqual([]);
    expect(catalog.relationships).toEqual([]);
  });
});

describe("findArtifacts", () => {
  const catalog = createCatalog({
    id: "cat-1",
    name: "main",
    artifacts: [
      makeArtifact("a1", { type: "binary", status: "built", labels: { env: "dev" } }),
      makeArtifact("a2", { type: "library", status: "released", name: "core-lib" }),
      makeArtifact("a3", {
        type: "binary",
        status: "released",
        fingerprint: createFingerprint({
          origin: { repository: "repos/other" },
          sha256: "d".repeat(64),
          size: 200,
        }),
      }),
    ],
  });

  it("returns all artifacts with no filters", () => {
    expect(findArtifacts(catalog)).toHaveLength(3);
  });

  it("filters by type", () => {
    expect(findArtifacts(catalog, { type: "library" })).toHaveLength(1);
  });

  it("filters by status", () => {
    expect(findArtifacts(catalog, { status: "released" })).toHaveLength(2);
  });

  it("filters by name substring", () => {
    expect(findArtifacts(catalog, { name: "core" })).toHaveLength(1);
  });

  it("filters by repository origin", () => {
    expect(findArtifacts(catalog, { repository: "repos/other" })).toHaveLength(1);
  });

  it("filters by label", () => {
    expect(findArtifacts(catalog, { label: { key: "env", value: "dev" } })).toHaveLength(1);
  });
});
