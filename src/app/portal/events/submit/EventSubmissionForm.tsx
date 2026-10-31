"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { PaymentLogos } from "./PaymentLogos";
import styles from "./page.module.css";

const MAX_UPLOAD_SIZE = 2 * 1024 * 1024;

const eventCategories = [
  "Faith & Spirituality",
  "Personal Growth",
  "Business & Career",
  "Wellness",
  "Motherhood & Family",
  "Community & Networking",
  "Creative Workshop",
  "Education",
  "Other",
] as const;

const eventFormats = ["In Person", "Online", "Hybrid"] as const;

type EventFormat = (typeof eventFormats)[number];

type ListingPreview = {
  title: string;
  organizer: string;
  category: string;
  date: string;
  time: string;
  place: string;
  price: string;
  description: string;
};

type SubmissionContextValue = {
  saveDraft: () => void;
};

const SubmissionContext = createContext<SubmissionContextValue | null>(null);

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T00:00:00Z`));
}

function formatTime(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", { timeZone: "UTC", hour: "numeric", minute: "2-digit" }).format(new Date(`1970-01-01T${value}:00Z`));
}

function InputField({ helper, label, name, placeholder, required = false, type = "text" }: { helper?: string; label: string; name: string; placeholder?: string; required?: boolean; type?: string }) {
  return (
    <label className={styles.field}>
      <span>{label}{required && "*"}</span>
      <input name={name} placeholder={placeholder} required={required} type={type} />
      {helper && <small>{helper}</small>}
    </label>
  );
}

function UploadField({ description, name, onChange, title }: { description: string; name: string; onChange?: (file: File | null) => void; title: string }) {
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    const tooLarge = Boolean(file && file.size > MAX_UPLOAD_SIZE);
    event.target.setCustomValidity(tooLarge ? "Please choose an image under 2MB." : "");
    setError(tooLarge ? "Please choose an image under 2MB." : "");
    setFileName(file && !tooLarge ? file.name : "");
    onChange?.(tooLarge ? null : file);
  }

  return (
    <label className={styles.logoUpload}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m0 0L7 8m5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" /></svg>
      <strong>{title}</strong>
      <span>{fileName || description}</span>
      {error && <em role="alert">{error}</em>}
      <input className={styles.fileInput} name={name} type="file" accept="image/png,image/jpeg" onChange={chooseFile} />
    </label>
  );
}

export default function EventSubmissionForm({ children, className }: { children: ReactNode; className: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [dialog, setDialog] = useState<"preview" | "payment" | "complete" | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [format, setFormat] = useState<EventFormat>("In Person");
  const [flyerUrl, setFlyerUrl] = useState("");
  const [preview, setPreview] = useState<ListingPreview | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => () => {
    if (flyerUrl) URL.revokeObjectURL(flyerUrl);
  }, [flyerUrl]);

  function formValues() {
    return Object.fromEntries([...new FormData(formRef.current ?? undefined).entries()].filter(([, value]) => typeof value === "string"));
  }

  function chooseFlyer(file: File | null) {
    setFlyerUrl(file ? URL.createObjectURL(file) : "");
  }

  function saveDraft() {
    window.sessionStorage.setItem("nbb-event-draft", JSON.stringify(formValues()));
    setStatus("Draft saved for this browser session.");
  }

  function previewListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = formValues();
    const location = [format === "Online" ? "" : values.venue, values.city].filter(Boolean).join(", ");
    setPreview({
      title: String(values.eventTitle),
      organizer: String(values.organizer),
      category: String(values.category),
      date: formatDate(String(values.eventDate)),
      time: `${formatTime(String(values.startTime))} – ${formatTime(String(values.endTime))}`,
      place: `${location} · ${format}`,
      price: String(values.price || ""),
      description: String(values.description),
    });
    setDialog("preview");
  }

  function completePayment() {
    window.sessionStorage.removeItem("nbb-event-draft");
    setDialog("complete");
  }

  function closeDialog() {
    if (dialog === "complete") {
      setFormKey((current) => current + 1);
      setFormat("In Person");
      setFlyerUrl("");
    }
    setDialog(null);
  }

  return (
    <SubmissionContext.Provider value={{ saveDraft }}>
      <form className={className} key={formKey} ref={formRef} onSubmit={previewListing}>
        <div className={styles.formColumn}>
          <section className={styles.detailsCard}>
            <header><h2>Tell Us About Your Event</h2><p>Share the details below so we can present your event clearly and help the right audience discover it.</p></header>
            <InputField label="Event Title" name="eventTitle" placeholder="e.g. Faith & Wellness Workshop" required />
            <InputField label="Organizer / Business Name" name="organizer" placeholder="Your organization, business, or community name" required />
            <InputField helper="Host Name" label="Your Name/Host Name" name="host" required />
            <label className={styles.field}>
              <span>Event Category*</span>
              <select name="category" defaultValue="" required><option value="" disabled>Select a category</option>{eventCategories.map((category) => <option key={category}>{category}</option>)}</select>
            </label>
            <label className={styles.field}>
              <span>Event Description*</span>
              <textarea name="description" placeholder="Tell attendees what the event is about, what they can expect, and who it is for." required />
            </label>
          </section>

          <section className={styles.detailsCard}>
            <header><h2>When &amp; Where</h2></header>
            {format !== "Online" && <InputField label="Venue Name" name="venue" placeholder="e.g. Community Centre" />}
            <InputField label="City / Location" name="city" placeholder="e.g. Mississauga, ON" required />
            <fieldset className={styles.formatField}>
              <legend>Event Format*</legend>
              <div>
                {eventFormats.map((option) => (
                  <label key={option}>
                    <input checked={format === option} name="format" onChange={() => setFormat(option)} type="radio" value={option} />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className={styles.threeColumns}>
              <InputField label="Event Date" name="eventDate" required type="date" />
              <InputField label="Start Time" name="startTime" required type="time" />
              <InputField label="End Time" name="endTime" required type="time" />
            </div>
          </section>

          <section className={styles.detailsCard}>
            <header><h2>Registration &amp; Tickets</h2></header>
            <InputField label="Ticket Price" name="price" placeholder="e.g. $25 or Free" />
            <InputField helper="Attendees will be directed to this link to register for the event." label="Registration Link" name="registrationUrl" placeholder="https://your-registration-link.com" required type="url" />
            <p className={styles.orDivider}>or</p>
            <InputField helper="Attendees will be directed to this link to purchase tickets." label="Payment Link — Optional" name="paymentUrl" placeholder="https://your-payment-link.com" type="url" />
          </section>

          <section className={styles.detailsCard}>
            <header><h2>Organizer Contact</h2></header>
            <div className={styles.twoColumns}>
              <InputField label="Contact Email" name="email" placeholder="hello@yourbusiness.com" required type="email" />
              <InputField label="Phone / WhatsApp — Optional" name="whatsapp" type="tel" />
            </div>
            <p className={styles.helper}>This information is used to contact you regarding your listing unless you choose to display it publicly.</p>
          </section>

          <section className={styles.detailsCard}>
            <header><h2>Upload Event Flyer</h2></header>
            <div className={styles.twoColumns}>
              <UploadField description="Upload the image you would like displayed with your event listing. JPG or PNG • Maximum 2MB" name="eventFlyer" onChange={chooseFlyer} title="Event Flyer or Cover Image" />
              <UploadField description="JPG or PNG • Maximum 2MB" name="organizerLogo" title="Organizer Logo — Optional" />
            </div>
          </section>
        </div>

        {children}
      </form>
      {status && <p className={styles.formStatus} role="status">{status}</p>}
      {dialog && (
        <div className={styles.dialogBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(); }}>
          <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="event-dialog-title">
            <button className={styles.dialogClose} onClick={closeDialog} type="button" aria-label="Close dialog">×</button>
            {dialog === "preview" && preview && (
              <>
                <p className={styles.dialogEyebrow}>Listing Preview</p>
                {flyerUrl && <Image className={styles.dialogFlyer} src={flyerUrl} alt="" width={484} height={220} unoptimized />}
                <h2 id="event-dialog-title">{preview.title}</h2>
                <p>{preview.organizer}</p>
                <span>{preview.category}</span>
                <ul className={styles.listingDetails}>
                  <li>{preview.date} · {preview.time}</li>
                  <li>{preview.place}</li>
                  {preview.price && <li>Tickets: {preview.price}</li>}
                </ul>
                <p>{preview.description}</p>
                <div className={styles.dialogActions}>
                  <button className={styles.dialogAction} onClick={() => setDialog("payment")} type="button">Continue to Payment</button>
                  <button className={styles.dialogSecondary} onClick={closeDialog} type="button">Continue Editing</button>
                </div>
              </>
            )}
            {dialog === "payment" && (
              <>
                <p className={styles.dialogEyebrow}>Promote Your Event for $15</p>
                <h2 id="event-dialog-title">Secure Checkout</h2>
                <p>Your $15 promotional fee is a one-time payment for this event submission.</p>
                <PaymentLogos />
                <div className={styles.dialogActions}>
                  <button className={styles.dialogAction} onClick={completePayment} type="button">Pay $15 &amp; Submit Event</button>
                  <button className={styles.dialogSecondary} onClick={() => setDialog("preview")} type="button">Back to Preview</button>
                </div>
              </>
            )}
            {dialog === "complete" && (
              <>
                <p className={styles.dialogEyebrow}>Payment Complete</p>
                <h2 id="event-dialog-title">Event Submitted Successfully</h2>
                <p>Thank you! Your event has been submitted, and your payment has been received.</p>
                <p>Our team will review your submission to make sure it meets Nothing But Beauty Portal&apos;s event guidelines. Once approved, your event will be published on the Events page.</p>
                <p>You&apos;ll receive a confirmation once your event is live.</p>
                <button className={styles.dialogAction} onClick={closeDialog} type="button">Done</button>
              </>
            )}
          </section>
        </div>
      )}
    </SubmissionContext.Provider>
  );
}

export function EventSubmissionActions() {
  const actions = useContext(SubmissionContext);
  if (!actions) return null;

  return (
    <>
      <button type="submit"><Image src="/join-community/icon-preview-listing.svg" alt="" width={15} height={15} /> Preview Listing</button>
      <button className={styles.secondaryButton} onClick={actions.saveDraft} type="button"><Image src="/shared/icon-save-draft.svg" alt="" width={15} height={15} /> Save Draft</button>
    </>
  );
}
