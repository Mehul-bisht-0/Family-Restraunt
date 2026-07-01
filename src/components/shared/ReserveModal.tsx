"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Modal, ModalContent, ModalTrigger } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { WhatsappIcon, CheckIcon } from "@/components/shared/Icons";
import { SITE } from "@/content/site";
import { useTrack } from "@/lib/track";

interface ReserveModalProps {
  trigger: ReactNode;
  purpose?: string;
}

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
}

const EMPTY: FormData = { name: "", phone: "", date: "", time: "", guests: "2", note: "" };

export function ReserveModal({ trigger, purpose }: ReserveModalProps) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<FormData>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const track = useTrack();

  const update =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setData((d) => ({ ...d, [field]: e.target.value }));

  function buildMessage(): string {
    const lines = [
      `*Reservation Enquiry — ${SITE.name}*`,
      purpose ? `Purpose: ${purpose}` : "",
      `Name: ${data.name || "—"}`,
      `Phone: ${data.phone || "—"}`,
      data.date ? `Date: ${data.date}` : "",
      data.time ? `Time: ${data.time}` : "",
      `Guests: ${data.guests || "—"}`,
      data.note ? `Note: ${data.note}` : "",
      "",
      "Please confirm availability. Thank you!",
    ].filter(Boolean);
    return encodeURIComponent(lines.join("\n"));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const url = `https://wa.me/${SITE.whatsapp}?text=${buildMessage()}`;
    track("reserve_submit", { purpose: purpose ?? "table", guests: data.guests });
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) track("reserve_click", { source: purpose ? "event" : "header" });
    if (!next) {
      setTimeout(() => {
        setSubmitted(false);
        setData(EMPTY);
      }, 200);
    }
  }

  return (
    <Modal open={open} onOpenChange={handleOpenChange}>
      <ModalTrigger asChild>{trigger}</ModalTrigger>
      <ModalContent
        title="Reserve Your Table"
        description="We'll confirm your reservation on WhatsApp instantly."
      >
        {submitted ? (
          <div className="flex flex-col items-center gap-5 py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center border border-ember text-ember">
              <CheckIcon className="h-5 w-5" />
            </div>
            <p className="heading-sm text-charcoal">Opening WhatsApp…</p>
            <p className="caption text-stone">
              If WhatsApp didn&apos;t open, tap below.
            </p>
            <Button
              variant="ember-fill"
              size="md"
              href={`https://wa.me/${SITE.whatsapp}?text=${buildMessage()}`}
              onClick={() => track("whatsapp_click", { source: "reserve_fallback" })}
            >
              <WhatsappIcon className="h-4 w-4" />
              Send on WhatsApp
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {purpose && <div className="tag tag-ember w-fit">Enquiry: {purpose}</div>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Name" htmlFor="r-name">
                <input id="r-name" required value={data.name} onChange={update("name")} placeholder="e.g. Priya Sharma" className={inputCls} />
              </Field>
              <Field label="Phone" htmlFor="r-phone">
                <input id="r-phone" type="tel" required value={data.phone} onChange={update("phone")} placeholder="10-digit mobile" className={inputCls} />
              </Field>
              <Field label="Date" htmlFor="r-date">
                <input id="r-date" type="date" value={data.date} onChange={update("date")} className={inputCls} />
              </Field>
              <Field label="Time" htmlFor="r-time">
                <input id="r-time" type="time" value={data.time} onChange={update("time")} className={inputCls} />
              </Field>
            </div>
            <Field label="Guests" htmlFor="r-guests">
              <input id="r-guests" type="number" min={1} max={80} value={data.guests} onChange={update("guests")} className={inputCls} />
            </Field>
            <Field label="Note (optional)" htmlFor="r-note">
              <textarea id="r-note" rows={2} value={data.note} onChange={update("note")} placeholder="Decor, seating preference…" className={inputCls} />
            </Field>
            <Button type="submit" variant="ember-fill" size="lg" className="w-full">
              <WhatsappIcon className="h-4 w-4" />
              Confirm on WhatsApp
            </Button>
            <p className="text-center caption text-stone">No payment needed. We&apos;ll confirm availability on WhatsApp.</p>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

const inputCls =
  "w-full border border-taupe bg-smoke px-3 py-2.5 text-sm text-charcoal font-sans font-medium placeholder:text-stone transition-colors focus:border-ember focus:outline-none rounded-sm";
