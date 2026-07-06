import { describe, expect, it } from "vitest";
import { createRelationship } from "../src/relationship.js";

describe("createRelationship", () => {
  it("creates a relationship between artifacts", () => {
    const rel = createRelationship({
      id: "rel-1",
      sourceId: "art-source",
      targetId: "art-target",
      kind: "derived-from",
      metadata: { reason: "build output" },
    });

    expect(rel.id).toBe("rel-1");
    expect(rel.sourceId).toBe("art-source");
    expect(rel.targetId).toBe("art-target");
    expect(rel.kind).toBe("derived-from");
    expect(rel.metadata).toEqual({ reason: "build output" });
    expect(rel.createdAt).toBeTruthy();
  });
});
