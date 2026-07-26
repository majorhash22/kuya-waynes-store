"use client";

import { FormEvent, useState } from "react";
import { CheckIcon } from "./Icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-confirmation">
        <CheckIcon size={34} />
        <h3>Thanks for reaching out.</h3>
        <p>This preview does not send email yet. Connect the form to your preferred provider before launch.</p>
        <button className="text-link" onClick={() => setSent(false)}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email address<input name="email" required type="email" autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>
          What can we help with?
          <select name="topic" defaultValue="general">
            <option value="general">General question</option>
            <option value="delivery">Delivery inquiry</option>
            <option value="party">Lechon or party order</option>
            <option value="cargo">Balikbayan box shipping</option>
            <option value="tax">Tax filing assistance</option>
            <option value="travel">Travel booking</option>
          </select>
        </label>
      </div>
      <label>Your message<textarea name="message" required rows={6} /></label>
      <button className="button button-red" type="submit">Send message</button>
    </form>
  );
}
