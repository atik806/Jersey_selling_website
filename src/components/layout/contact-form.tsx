"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { contactSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { InputField, SelectField, TextareaField } from "@/components/ui/field";

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  if (sent) {
    return (
      <div className="bg-success-soft text-success flex items-start gap-3 rounded-lg p-6" role="status">
        <CheckCircle2 className="size-6 shrink-0" aria-hidden />
        <div>
          <p className="font-semibold">Message sent</p>
          <p className="text-sm">
            Thanks for getting in touch. We usually reply within one working day. (Demo: nothing was actually sent.)
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        const result = contactSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
        if (!result.success) {
          setErrors(toFieldErrors(result.error));
          return;
        }
        setErrors({});
        setLoading(true);
        window.setTimeout(() => setSent(true), 600);
      }}
    >
      <InputField name="name" label="Name" autoComplete="name" error={errors.name} />
      <InputField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
      <SelectField name="topic" label="Topic" error={errors.topic} containerClassName="sm:col-span-2" defaultValue="">
        <option value="">Choose a topic</option>
        <option>Order or delivery</option>
        <option>Returns & exchanges</option>
        <option>Sizing help</option>
        <option>Custom or team orders</option>
        <option>Something else</option>
      </SelectField>
      <TextareaField
        name="message"
        label="Message"
        error={errors.message}
        containerClassName="sm:col-span-2"
        placeholder="Include your order number if you have one."
      />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" loading={loading} loadingText="Sending…">
          Send message
        </Button>
      </div>
    </form>
  );
}
