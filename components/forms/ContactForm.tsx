"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { contactSchema, interests, type ContactInput } from "@/lib/forms";
import { Field, Honeypot, Input, Select, Textarea } from "./fields";
import { FormSuccess } from "./FormSuccess";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, reset, getValues, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", company: "", phone: "", email: "", message: "", website: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    setServerError("");
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.ok) setStatus("sent");
    else {
      setStatus("error");
      setServerError(json.error ?? "Something went wrong. Please try again.");
    }
  };

  if (status === "sent") {
    const v = getValues();
    return (
      <FormSuccess
        title="Thank you! Message received."
        text="Our team will get back to you within one working day. For a faster response, continue the conversation on WhatsApp."
        whatsappMessage={`Hello Rightway, I'm ${v.name}${v.company ? ` from ${v.company}` : ""}. I just sent an enquiry about ${v.interest}: ${v.message}`}
        onReset={() => { reset(); setStatus("idle"); }}
      />
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message;
  const aria = (k: keyof ContactInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `c-${k}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot {...register("website")} />
      <Field label="Full name" htmlFor="c-name" required error={err("name")}>
        <Input id="c-name" autoComplete="name" placeholder="Your name" {...register("name")} {...aria("name")} />
      </Field>
      <Field label="Company" htmlFor="c-company" error={err("company")}>
        <Input id="c-company" autoComplete="organization" placeholder="Company name" {...register("company")} />
      </Field>
      <Field label="Phone" htmlFor="c-phone" required error={err("phone")}>
        <Input id="c-phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...register("phone")} {...aria("phone")} />
      </Field>
      <Field label="Email" htmlFor="c-email" required error={err("email")}>
        <Input id="c-email" type="email" autoComplete="email" placeholder="you@company.com" {...register("email")} {...aria("email")} />
      </Field>
      <Field label="I'm interested in" htmlFor="c-interest" required error={err("interest")} className="sm:col-span-2">
        <Select id="c-interest" placeholder="Select a service" options={interests} {...register("interest")} {...aria("interest")} />
      </Field>
      <Field label="Message" htmlFor="c-message" required error={err("message")} className="sm:col-span-2">
        <Textarea id="c-message" rows={5} placeholder="Tell us about your product, quantity and timeline…" {...register("message")} {...aria("message")} />
      </Field>

      {status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">{serverError}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-[0.8125rem] text-muted">We reply within one working day. Your details stay private.</p>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary disabled:opacity-70">
          {isSubmitting ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={17} />}
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
