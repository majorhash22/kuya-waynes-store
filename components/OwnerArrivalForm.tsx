"use client";

import { FormEvent, useState } from "react";
import { CheckIcon } from "./Icons";

export function OwnerArrivalForm() {
  const [saved, setSaved] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const entry = {
      id: crypto.randomUUID(),
      name: String(form.get("name") || ""),
      description: String(form.get("description") || ""),
      date: new Date().toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" }),
      image: String(form.get("image") || "") || undefined
    };
    const existing = JSON.parse(window.localStorage.getItem("kuya-waynes-arrivals-v1") || "[]");
    window.localStorage.setItem("kuya-waynes-arrivals-v1", JSON.stringify([entry, ...existing]));
    event.currentTarget.reset();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3500);
  }

  return (
    <form className="owner-form" onSubmit={submit}>
      <label>
        Item name
        <input name="name" required placeholder="Example: Ube Spanish Bread" />
      </label>
      <label>
        One-line update
        <textarea name="description" required rows={4} placeholder="Tell customers what just arrived." />
      </label>
      <label>
        Image URL
        <input name="image" type="url" placeholder="https://..." />
      </label>
      <button className="button button-red" type="submit">Publish local preview</button>
      {saved ? <p className="form-success"><CheckIcon /> Saved. The entry now appears on What&apos;s New in this browser.</p> : null}
    </form>
  );
}
