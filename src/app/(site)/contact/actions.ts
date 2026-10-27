"use server";

import type { ContactNoteState } from "@/lib/contact-message";
import { contactMessageSchema } from "@/lib/contact-message";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const notConnectedMessage =
  "The message card is still being connected. Until then, the map is the surest way to reach us.";

const failedMessage =
  "The note could not be sent just now. Please try again, or use the map to find us.";

export async function sendContactNote(
  _previousState: ContactNoteState,
  formData: FormData,
): Promise<ContactNoteState> {
  const trap = formData.get("company");

  if (typeof trap === "string" && trap.trim().length > 0) {
    return {
      status: "success",
      message: "Your note is with the family in Shama.",
    };
  }

  const parsed = contactMessageSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;

    return {
      status: "error",
      fieldErrors: {
        name: errors.name?.[0],
        phone: errors.phone?.[0],
        message: errors.message?.[0],
      },
    };
  }

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return { status: "error", message: notConnectedMessage };
  }

  try {
    const supabase = createAdminSupabaseClient();
    const { error } = await supabase.from("messages").insert(parsed.data);

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error("Contact note could not be sent", error);

    return { status: "error", message: failedMessage };
  }

  const firstName = parsed.data.name.split(/\s+/)[0];

  return {
    status: "success",
    message: `Thank you, ${firstName}. The note is with the family in Shama.`,
  };
}
