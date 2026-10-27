import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { sendContactNote } from "@/app/(site)/contact/actions";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

vi.mock("@/lib/supabase/admin", () => ({
  createAdminSupabaseClient: vi.fn(),
}));

const insert = vi.fn();

function makeForm(values: Record<string, string>): FormData {
  const form = new FormData();

  for (const [key, value] of Object.entries(values)) {
    form.set(key, value);
  }

  return form;
}

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "service-role-key");

  insert.mockReset();
  insert.mockResolvedValue({ error: null });

  vi.mocked(createAdminSupabaseClient).mockReturnValue({
    from: vi.fn().mockReturnValue({ insert }),
  } as unknown as ReturnType<typeof createAdminSupabaseClient>);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("sendContactNote", () => {
  it("inserts a normalized note with the service role", async () => {
    const state = await sendContactNote(
      { status: "idle" },
      makeForm({
        name: " Asha Rawat ",
        phone: "+91 98765 43210",
        message: " Is the wild honey back in stock? ",
      }),
    );

    expect(state.status).toBe("success");
    expect(state.message).toContain("Asha");
    expect(insert).toHaveBeenCalledWith({
      name: "Asha Rawat",
      phone: "9876543210",
      message: "Is the wild honey back in stock?",
    });
  });

  it("returns field errors before touching the database", async () => {
    const state = await sendContactNote(
      { status: "idle" },
      makeForm({ name: "A", phone: "12345", message: "" }),
    );

    expect(state.status).toBe("error");
    expect(state.fieldErrors?.name).toBeTruthy();
    expect(state.fieldErrors?.phone).toBeTruthy();
    expect(state.fieldErrors?.message).toBeTruthy();
    expect(createAdminSupabaseClient).not.toHaveBeenCalled();
  });

  it("accepts a honeypot submission without inserting", async () => {
    const state = await sendContactNote(
      { status: "idle" },
      makeForm({ name: "", phone: "", message: "", company: "spam" }),
    );

    expect(state.status).toBe("success");
    expect(createAdminSupabaseClient).not.toHaveBeenCalled();
  });

  it("explains when the message card is not connected", async () => {
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");

    const state = await sendContactNote(
      { status: "idle" },
      makeForm({
        name: "Asha Rawat",
        phone: "9876543210",
        message: "A note.",
      }),
    );

    expect(state.status).toBe("error");
    expect(state.message).toContain("still being connected");
    expect(createAdminSupabaseClient).not.toHaveBeenCalled();
  });

  it("returns a friendly error when the insert fails", async () => {
    insert.mockResolvedValueOnce({ error: { message: "boom" } });

    const state = await sendContactNote(
      { status: "idle" },
      makeForm({
        name: "Asha Rawat",
        phone: "9876543210",
        message: "A note.",
      }),
    );

    expect(state.status).toBe("error");
    expect(state.message).toContain("could not be sent");
  });
});
