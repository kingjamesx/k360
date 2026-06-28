"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { interestAreas } from "../content";

const CONTACT_EMAIL = "hello@koc360.com";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(fields: {
  name: string;
  email: string;
  message: string;
}): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  if (!fields.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (fields.message.trim().length < 10) {
    errors.message = "Tell us a little more (10+ characters).";
  }
  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      organization: String(data.get("organization") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    // No backend is wired yet, so we hand the enquiry to the user's mail
    // client with everything pre-filled. To send server-side instead, POST
    // these fields to a route handler (e.g. /api/contact backed by Resend).
    const subject = `KOC360 Consultation — ${fields.name}`;
    const body = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      fields.organization ? `Organization: ${fields.organization}` : null,
      `Area of interest: ${fields.interest || "Not specified"}`,
      "",
      fields.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="formCard formConfirm" role="status" aria-live="polite">
        <CheckCircle2 size={34} aria-hidden="true" />
        <h3>Your enquiry is ready to send.</h3>
        <p>
          We&apos;ve opened a pre-filled email to our advisory team. If nothing
          appeared, write to us directly at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="formCard" onSubmit={handleSubmit} noValidate>
      <div className="formRow">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
          />
          {errors.name && (
            <span className="fieldError" id="cf-name-error">
              {errors.name}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
          />
          {errors.email && (
            <span className="fieldError" id="cf-email-error">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="formRow">
        <div className="field">
          <label htmlFor="cf-org">
            Organization <span className="optional">(optional)</span>
          </label>
          <input
            id="cf-org"
            name="organization"
            type="text"
            autoComplete="organization"
          />
        </div>
        <div className="field">
          <label htmlFor="cf-interest">Area of interest</label>
          <select id="cf-interest" name="interest" defaultValue="">
            <option value="" disabled>
              Select a focus…
            </option>
            {interestAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-message">How can we help?</label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Share the mandate, opportunity, or portfolio question that needs clearer thinking."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
        />
        {errors.message && (
          <span className="fieldError" id="cf-message-error">
            {errors.message}
          </span>
        )}
      </div>

      <button className="button buttonPrimary" type="submit">
        Request Consultation
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="formNote">
        Confidential. We typically respond within two business days.
      </p>
    </form>
  );
}
