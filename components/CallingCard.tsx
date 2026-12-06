"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/data";
import s from "./CallingCard.module.css";

export default function CallingCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const wordCount = msg.trim() ? msg.trim().split(/\s+/).length : 0;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const reset = () => {
    setName("");
    setEmail("");
    setMsg("");
    setSent(false);
  };

  return (
    <section id="calling-card" className={s.section}>
      <div className={s.head}>
        <div className={s.kicker}>VI · Contact</div>
        <h2 className={s.title}>Calling Card</h2>
      </div>

      <div className={s.grid}>
        <div className={s.form}>
          <div className={s.formHead}>
            <span className={s.formTitle}>SEND A MESSAGE</span>
            <span className={s.small}>REPLY BY EMAIL</span>
          </div>

          {!sent ? (
            <form onSubmit={onSubmit} className={s.fields}>
              <div className={s.row}>
                <label className={s.label}>
                  YOUR NAME
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className={s.input}
                  />
                </label>
                <label className={s.label}>
                  YOUR EMAIL
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ada@engine.co"
                    className={s.input}
                  />
                </label>
              </div>
              <label className={s.label}>
                MESSAGE
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="I’d like to discuss a project…"
                  className={s.textarea}
                />
              </label>
              <div className={s.footer}>
                <span className={s.small}>WORDS: {wordCount}</span>
                <button type="submit" className={s.send}>
                  <span>Send Message ☞</span>
                </button>
              </div>
            </form>
          ) : (
            <div className={s.sent} role="status">
              <div className={s.stamp}>SENT</div>
              <p>
                Thank you, {name}. Your email app should now open with the message ready to send — I’ll reply to{" "}
                {email}.
              </p>
              <button type="button" onClick={reset} className={s.another}>
                SEND ANOTHER
              </button>
            </div>
          )}
        </div>

        <div className={s.card}>
          <div className={s.emblem}>
            <span className={s.emblemTop}>Edited by</span>
            <span className={s.emblemSD}>SD</span>
            <span className={s.emblemYear}>MMXXVI</span>
          </div>
          <div className={s.regards}>With Kind Regards from</div>
          <div className={s.cardName}>Sayam Damor</div>
          <div className={s.cardRole}>Full-Stack Engineer &amp; CTO, Jolt Studios</div>
          <div className={s.cardRule} />
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={s.cardLink}>
            ☞ github.com/sayamdamor05
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={s.cardLink}>
            ☞ linkedin.com/in/sayamdamor
          </a>
          <a href={`mailto:${CONTACT.email}`} className={s.cardLink}>
            ☞ {CONTACT.email}
          </a>
        </div>
      </div>
    </section>
  );
}
