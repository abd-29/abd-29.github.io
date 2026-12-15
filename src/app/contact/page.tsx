"use client";
import { T, useLanguage } from "@/components/Language";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";

export default function ContactPage() {
  const { t } = useLanguage();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile.contactEndpoint) { setStatus("Message delivery is not configured yet."); return; }
    const form = event.currentTarget;
    setSending(true);
    try {
      const response = await fetch(profile.contactEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Delivery failed");
      form.reset(); setStatus("Message sent.");
    } catch { setStatus("Unable to send the message. Please try again."); }
    finally { setSending(false); }
  }
  return (
    <main className="contact">
      <div className="eyebrow"><T text={"Get in touch"} /></div><h1><T text={"Let's connect"} /><span className="blue">.</span></h1>
      <p className="lead"><T text={"Have a project in mind, a career opportunity, or simply want to talk about data and technology? I'd love to hear from you."} /></p>
      <div className="contact-grid">
        <section aria-label="Contact information">
          <div className="contact-item"><span className="contact-icon">✉</span><div><small>Email</small>{profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : <strong><T text={"Email address to be added"} /></strong>}</div></div>
          <div className="contact-item"><span className="contact-icon">in</span><div><small>LinkedIn</small>{profile.linkedin ? <a href={profile.linkedin}>{profile.name}</a> : <strong>{profile.name}</strong>}</div></div>
          <a className="contact-item" href={profile.github}><span className="contact-icon">&lt;/&gt;</span><div><small>GitHub</small><strong>github.com/abd-29 ↗</strong></div></a>
          <div className="availability"><span className="dot"/><div><strong><T text={"Open to opportunities"} /></strong><br/><T text={"Data Engineer · Full-time · September 2027"} /></div></div>
        </section>
        <form className="contact-form" onSubmit={submit}>
          <h2><T text={"Send me a message"} /></h2><div className="fields"><div className="field"><label htmlFor="name"><T text={"Your name"} /></label><input id="name" name="name" placeholder="Jane Doe" required /></div><div className="field"><label htmlFor="email"><T text={"Your email"} /></label><input id="email" name="email" type="email" placeholder="jane@example.com" required /></div></div>
          <div className="field"><label htmlFor="subject"><T text={"Subject"} /></label><input id="subject" name="subject" required placeholder={t("What would you like to discuss?")} /></div>
          <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" required placeholder={t("Tell me a little about your project...")} /></div>
          <button className="primary" disabled={sending}>{t(sending ? "Sending…" : "Send message ↗")}</button><p className="notice" role="status">{t(status || (!profile.contactEndpoint ? "Message delivery not configured." : ""))}</p>
        </form>
      </div>
    </main>
  );
}
