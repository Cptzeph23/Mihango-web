import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { school } from "@/lib/school-data";

const YEAR_GROUPS = [
  "Grade 7 (CBE Junior High)",
  "Grade 8 (CBE Junior High)",
  "Grade 9 (CBE Junior High)",
  "Grade 10 (CBE Senior High)",
  "Grade 11 (CBE Senior High)",
  "Grade 12 (CBE Senior High)",
  "Form 3 (8-4-4)",
  "Form 4 (8-4-4)",
  "Year 8 — iLower",
  "Year 9 — iLower",
  "Year 10 — O-Level / IGCSE",
  "Year 11 — O-Level / IGCSE",
  "Year 12 — A-Level",
  "Year 13 — A-Level",
  "Not sure yet",
];

const PROGRAMMES = [
  "CBE Junior / Senior High",
  "Pearson Edexcel (iLower, O-Level, A-Level)",
  "8-4-4 Form 3–4",
  "Dini classes (Fiqh, Hadith, Qur'an)",
  "Not sure yet",
];

type Enquiry = {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  grade: string;
  programme: string;
  message: string;
  submittedAt: string;
};

function saveLocal(enquiry: Enquiry) {
  try {
    const existing = JSON.parse(localStorage.getItem("mihango-enquiries") || "[]") as Enquiry[];
    existing.unshift(enquiry);
    localStorage.setItem("mihango-enquiries", JSON.stringify(existing.slice(0, 50)));
  } catch {
    /* ignore storage errors in private mode */
  }
}

async function sendToSchool(enquiry: Enquiry) {
  const payload = {
    _subject: `Admission enquiry: ${enquiry.studentName} (${enquiry.programme})`,
    _template: "table",
    _captcha: "false",
    _replyto: enquiry.email,
    "Parent / guardian": enquiry.parentName,
    Email: enquiry.email,
    Phone: enquiry.phone,
    "Student name": enquiry.studentName,
    "Year / grade": enquiry.grade,
    Programme: enquiry.programme,
    Message: enquiry.message || "(none)",
  };

  const res = await fetch(`https://formsubmit.co/ajax/${school.email}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Could not reach the school inbox");
  }
  const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
  if (json.success === false) {
    throw new Error("The school inbox did not accept this enquiry");
  }
}

export function EnquireForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") || "").trim()) {
      setSent(true);
      form.reset();
      return;
    }
    const parentName = String(data.get("parentName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const studentName = String(data.get("studentName") || "").trim();
    const grade = String(data.get("grade") || "").trim();
    const programme = String(data.get("programme") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!parentName || !email || !phone || !studentName || !grade || !programme) {
      setError("Please complete all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const enquiry: Enquiry = {
      parentName,
      email,
      phone,
      studentName,
      grade,
      programme,
      message,
      submittedAt: new Date().toISOString(),
    };

    setSending(true);
    try {
      await sendToSchool(enquiry);
      saveLocal(enquiry);
      setSent(true);
      form.reset();
    } catch {
      saveLocal(enquiry);
      setError(
        `We could not send to ${school.email} from this browser. Your details were saved. Please email the office directly, or try again.`,
      );
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-lg border border-border bg-paper p-8">
        <h3 className="font-display text-2xl font-semibold">Thank you</h3>
        <p className="mt-3 text-ink-soft">
          Your enquiry has been sent to {school.email}. The admissions office will be in touch using
          the contact details you provided. You may also call us on {school.phone}.
        </p>
        <Button className="mt-6" type="button" onClick={() => setSent(false)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-lg border border-border bg-surface p-6 md:p-8">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Parent / guardian name" name="parentName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Student name" name="studentName" required />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <SelectField label="Year / grade applying for" name="grade" options={YEAR_GROUPS} />
        <SelectField label="Programme of interest" name="programme" options={PROGRAMMES} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message (optional)</Label>
        <Textarea id="message" name="message" placeholder="Tell us a little about the learner or your questions." />
      </div>
      {error ? (
        <p className="text-sm text-crimson">
          {error}{" "}
          <a className="font-semibold underline" href={school.emailHref}>
            Email {school.email}
          </a>
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={sending}>
        {sending ? "Sending to the school…" : "Submit enquiry"}
      </Button>
      <p className="text-xs text-muted">
        This form emails {school.email}. The first time it is used, that inbox may receive a one-time
        confirmation link from FormSubmit. After that, new enquiries arrive as they are sent.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {required ? " *" : ""}
      </Label>
      <Input id={name} name={name} type={type} required={required} />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label} *</Label>
      <select
        id={name}
        name={name}
        required
        defaultValue=""
        className="flex h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink outline-none focus-visible:border-crimson focus-visible:ring-2 focus-visible:ring-crimson/20"
      >
        <option value="" disabled>
          Please select
        </option>
        {options.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    </div>
  );
}
