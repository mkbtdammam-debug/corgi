import { describe, expect, it } from "vitest";
import { decodeVIN } from "../lib/decode";
import { DatabaseAdapter } from "../lib/db/adapter";

const adapter: DatabaseAdapter = {
  exec: async () => [],
  close: async () => {},
};

describe("model year block", () => {
  it("keeps a letter in position 7 on the 2010 through 2039 block", async () => {
    const result = await decodeVIN("1HGCM8AB49A004352", adapter);

    expect(result.components.modelYear?.year).toBe(2039);
  });

  it("keeps a current 2010-block year", async () => {
    const result = await decodeVIN("KM8K2CAB4PU001140", adapter);

    expect(result.components.modelYear?.year).toBe(2023);
  });
});
