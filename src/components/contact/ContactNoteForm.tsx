"use client";

import {
  ArrowRight,
  Check,
  Loader2,
  Mail,
  Mountain,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";

import { sendContactNote } from "@/app/(site)/contact/actions";
import { buttonStyles } from "@/components/ui/Button";
import type { ContactNoteState } from "@/lib/contact-message";
import { cn } from "@/lib/utils";

const NOTE_LIMIT = 2000;

const initialState: ContactNoteState = { status: "idle" };

const ruledPaper = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(24, 45, 35, 0.055) 31px, rgba(24, 45, 35, 0.055) 32px)",
} as const;

const labelClass =
  "block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-stone-500";

const fieldClass =
  "mt-2 w-full border-b border-forest-900/20 bg-transparent px-0 pb-2.5 pt-1 font-serif text-lg leading-8 text-forest-950 transition-colors placeholder:font-sans placeholder:text-[0.85rem] placeholder:text-stone-400 focus:border-terracotta-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 aria-invalid:border-terracotta-600";

const errorClass = "mt-1.5 text-[0.72rem] leading-5 text-terracotta-700";

const hintClass = "mt-1.5 text-[0.68rem] leading-5 text-stone-400";

const stampClass =
  "flex w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-[0.35rem] border-2 border-dashed border-terracotta-600/45 px-2 py-2 text-terracotta-700";

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className={errorClass}>
      {children}
    </p>
  );
}

export function ContactNoteForm() {
  const [formKey, setFormKey] = useState(0);

  return (
    <ContactNoteCard
      key={formKey}
      onWriteAnother={() => setFormKey((key) => key + 1)}
    />
  );
}

function ContactNoteCard({ onWriteAnother }: { onWriteAnother: () => void }) {
  const [state, formAction, pending] = useActionState(
    sendContactNote,
    initialState,
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const fieldErrors = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      return;
    }

    if (state.status !== "error") {
      return;
    }

    if (fieldErrors.name) {
      nameRef.current?.focus();
    } else if (fieldErrors.phone) {
      phoneRef.current?.focus();
    } else if (fieldErrors.message) {
      messageRef.current?.focus();
    }
  }, [state, fieldErrors.name, fieldErrors.phone, fieldErrors.message]);

  if (state.status === "success") {
    return (
      <div className="relative flex min-h-[26rem] flex-col overflow-hidden rounded-[1.8rem] bg-ivory-50 p-6 text-forest-950 shadow-lift sm:p-9">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={ruledPaper}
          aria-hidden="true"
        />
        <div className="relative flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.22em] text-stone-500">
              Message card · received
            </p>
            <span
              className={`${stampClass} rotate-6 border-forest-900/35 text-forest-800`}
              aria-hidden="true"
            >
              <Check className="h-4 w-4" strokeWidth={2} />
              <span className="font-serif text-[0.62rem] italic leading-none">
                Posted
              </span>
              <span className="text-[0.4rem] font-bold uppercase tracking-[0.16em]">
                Shama
              </span>
            </span>
          </div>

          <h3
            ref={successRef}
            tabIndex={-1}
            className="mt-10 max-w-md font-serif text-3xl leading-[1.02] tracking-[-0.04em] focus:outline-none sm:text-4xl"
          >
            The note is{" "}
            <span className="italic text-terracotta-600">at the counter.</span>
          </h3>
          <p
            role="status"
            className="mt-4 max-w-md text-[0.9rem] leading-7 text-stone-600"
          >
            {state.message ?? "Thank you. Your note is with the family in Shama."}
          </p>
          <p className="mt-2 max-w-md text-[0.78rem] leading-6 text-stone-500">
            We reply by phone. If you are setting out sooner, the map above
            still brings you to the deck.
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
            <button
              type="button"
              onClick={onWriteAnother}
              className={buttonStyles({ variant: "outline" })}
            >
              Write another note
            </button>
            <Link
              href="/restaurant/menu"
              className="group inline-flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              See the menu
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[1.8rem] bg-ivory-50 p-6 text-forest-950 shadow-lift sm:p-9">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={ruledPaper}
        aria-hidden="true"
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.22em] text-stone-500">
              Message card · Shama
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
              A note to the family.
            </h3>
          </div>
          <span className={stampClass} aria-hidden="true">
            <Mountain className="h-4 w-4" strokeWidth={1.6} />
            <span className="font-serif text-[0.62rem] italic leading-none">
              Shama
            </span>
            <span className="text-[0.4rem] font-bold uppercase tracking-[0.16em]">
              263633
            </span>
          </span>
        </div>

        <div className="mt-6 border-t border-dashed border-forest-900/20 pt-6">
          <form action={formAction} className="space-y-5 sm:space-y-6">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Your name
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={fieldErrors.name ? true : undefined}
                aria-describedby={
                  fieldErrors.name ? "contact-name-error" : undefined
                }
                placeholder="The name we should ask for"
                className={fieldClass}
              />
              {fieldErrors.name ? (
                <FieldError id="contact-name-error">
                  {fieldErrors.name}
                </FieldError>
              ) : null}
            </div>

            <div>
              <label htmlFor="contact-phone" className={labelClass}>
                Phone
              </label>
              <div
                className={cn(
                  "mt-2 flex items-baseline gap-2 border-b pb-2.5 pt-1 transition-colors focus-within:border-terracotta-600 focus-within:ring-2 focus-within:ring-terracotta-500/30 focus-within:ring-offset-2 focus-within:ring-offset-ivory-50",
                  fieldErrors.phone
                    ? "border-terracotta-600"
                    : "border-forest-900/20",
                )}
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 text-sm text-stone-500"
                >
                  +91
                </span>
                <input
                  ref={phoneRef}
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  required
                  maxLength={20}
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  aria-invalid={fieldErrors.phone ? true : undefined}
                  aria-describedby={
                    fieldErrors.phone
                      ? "contact-phone-error"
                      : "contact-phone-hint"
                  }
                  placeholder="98765 43210"
                  className="w-full border-0 bg-transparent p-0 font-serif text-lg leading-8 text-forest-950 placeholder:font-sans placeholder:text-[0.85rem] placeholder:text-stone-400 focus:outline-none"
                />
              </div>
              {fieldErrors.phone ? (
                <FieldError id="contact-phone-error">
                  {fieldErrors.phone}
                </FieldError>
              ) : (
                <p id="contact-phone-hint" className={hintClass}>
                  10-digit mobile number.
                </p>
              )}
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="contact-message" className={labelClass}>
                  Your note
                </label>
                <span
                  aria-hidden="true"
                  className="text-[0.6rem] tabular-nums text-stone-400"
                >
                  {message.length}/{NOTE_LIMIT}
                </span>
              </div>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                required
                rows={4}
                maxLength={NOTE_LIMIT}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={fieldErrors.message ? true : undefined}
                aria-describedby={
                  fieldErrors.message ? "contact-message-error" : undefined
                }
                placeholder="Stock, delivery, a visit — tell us what you need."
                className={`${fieldClass} resize-y`}
              />
              {fieldErrors.message ? (
                <FieldError id="contact-message-error">
                  {fieldErrors.message}
                </FieldError>
              ) : null}
            </div>

            {state.status === "error" && state.message ? (
              <p
                role="alert"
                className="rounded-xl border border-terracotta-600/30 bg-terracotta-500/10 px-4 py-3 text-[0.78rem] leading-5 text-terracotta-700"
              >
                {state.message}
              </p>
            ) : null}

            <div className="border-t border-dashed border-forest-900/20 pt-6">
              <button
                type="submit"
                disabled={pending}
                className={buttonStyles({
                  variant: "primary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                {pending ? (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                ) : (
                  <Send
                    className="h-4 w-4"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
                {pending ? "Sending the note…" : "Send the note"}
              </button>
              <p className="mt-3 flex items-start gap-1.5 text-[0.68rem] leading-5 text-stone-500">
                <Mail
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>
                  Goes to the shop counter in Shama.{" "}
                  <Link
                    href="/privacy"
                    className="underline decoration-forest-900/25 underline-offset-2 transition-colors hover:text-forest-950"
                  >
                    Read the privacy note
                  </Link>
                  .
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
