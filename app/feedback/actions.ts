"use server";

export type FeedbackState = { ok: boolean; message: string };

const MAX_MESSAGE = 4000;

// Saves a suggestion or correction. The feedback table accepts inserts from the
// public key but can never be read with it, so submissions stay private.
export async function sendFeedback(
  _prev: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  // Spam guard 1: a hidden field that people never fill in.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { ok: true, message: "Thank you. Your message has been received." };
  }

  const message = String(formData.get("message") ?? "").trim();
  const page = String(formData.get("page") ?? "").trim().slice(0, 300);
  const contact = String(formData.get("contact") ?? "").trim().slice(0, 200);

  if (message.length < 10) {
    return { ok: false, message: "Please write at least a sentence (10 characters or more)." };
  }
  if (message.length > MAX_MESSAGE) {
    return { ok: false, message: `Please keep your message under ${MAX_MESSAGE} characters.` };
  }
  // Spam guard 2: link-stuffed messages.
  const links = message.match(/https?:\/\//g)?.length ?? 0;
  if (links > 3) {
    return { ok: false, message: "Please include no more than three links." };
  }

  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!base || !key) {
    return { ok: false, message: "Feedback is not switched on yet. Please try again later." };
  }

  try {
    const res = await fetch(`${base}/rest/v1/feedback`, {
      method: "POST",
      headers: {
        apikey: key,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ message, page: page || null, contact: contact || null }),
    });
    if (!res.ok) {
      return { ok: false, message: "Sorry, your message could not be saved. Please try again." };
    }
  } catch {
    return { ok: false, message: "Sorry, your message could not be saved. Please try again." };
  }

  return { ok: true, message: "Thank you. Your message has been received." };
}
