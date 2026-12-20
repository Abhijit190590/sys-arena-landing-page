import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ getSupabase: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase", () => ({ getSupabase: mocks.getSupabase }));

import { getContent } from "@/lib/content/load";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";

describe("getContent", () => {
  beforeEach(() => {
    mocks.getSupabase.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => vi.restoreAllMocks());

  it("falls back to built-in content when the Supabase request throws", async () => {
    mocks.getSupabase.mockReturnValue({
      from: () => ({
        select: () => Promise.reject(new TypeError("fetch failed")),
      }),
    });

    await expect(getContent()).resolves.toEqual(DEFAULT_CONTENT);
    expect(console.error).toHaveBeenCalledWith(
      "[content] Supabase request threw; using built-in content:",
      expect.any(TypeError),
    );
  });
});
