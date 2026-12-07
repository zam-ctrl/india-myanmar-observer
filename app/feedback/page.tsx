import type { Metadata } from "next";
import { FeedbackForm } from "./FeedbackForm";

export const metadata: Metadata = { title: "Suggest or correct" };

export default function Feedback() {
  return (
    <section aria-labelledby="fb-title">
      <h1 id="fb-title" className="serif page-title">
        Suggest or correct
      </h1>
      <p className="lead" style={{ maxWidth: 640 }}>
        Spotted an error or a missing story? A person reads every message. Corrections are dated
        and shown at the foot of the item. Messages are private and never published.
      </p>
      <FeedbackForm />
    </section>
  );
}
