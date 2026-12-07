"use client";

import { useActionState } from "react";
import { sendFeedback, type FeedbackState } from "./actions";

const initial: FeedbackState = { ok: false, message: "" };

export function FeedbackForm() {
  const [state, action, pending] = useActionState(sendFeedback, initial);

  if (state.ok) {
    return (
      <p className="notice-ok" role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="message">Your suggestion or correction</label>
        <span className="hint" id="message-hint">
          Tell us what is wrong or missing, and include a link to a source if you can.
        </span>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          aria-describedby="message-hint"
        />
      </div>
      <div className="field">
        <label htmlFor="page">Which page or item? (optional)</label>
        <input id="page" name="page" type="text" maxLength={300} />
      </div>
      <div className="field">
        <label htmlFor="contact">Email, if you would like a reply (optional)</label>
        <span className="hint" id="contact-hint">
          Used only to reply to you. Never published.
        </span>
        <input
          id="contact"
          name="contact"
          type="email"
          maxLength={200}
          autoComplete="email"
          aria-describedby="contact-hint"
        />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message ? (
        <p className="notice-err" role="alert">
          {state.message}
        </p>
      ) : null}
      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending…" : "Send"}
        </button>
      </div>
    </form>
  );
}
