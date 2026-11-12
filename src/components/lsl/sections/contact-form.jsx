// @lsl/contact-form · managed by loystudiolab-ui · change upstream, not here.
import { useEffect, useRef, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FormAlert, FormSuccess, Honeypot } from "@/components/lsl/forms/field"
import { RadioTiles } from "@/components/lsl/forms/radio-tiles"

/*
  Contact form: name, email, organization (optional), reason (RadioTiles), message, a
  honeypot, inline validation, an error state that keeps the text and offers email, and a
  success state. Backend-agnostic: onSubmit(values) must return a promise.
    Base44: onSubmit={(v) => base44.entities.Inquiry.create({ ...v, status: "new" })}
  values: { name, email, organization, reason, message, source_page }
  This form is the page's accent CTA (rule C1): keep other buttons on the page plain.
*/
export function ContactForm({
  reasons,
  email,
  onSubmit,
  maxLength = 2000,
  submitLabel = "Send message",
  note = "Fields marked * are required. We only use your details to reply to you.",
}) {
  const [state, setState] = useState("idle") // idle | sending | sent | error
  const [sentTo, setSentTo] = useState({ name: "", email: "" })
  const errorRef = useRef(null)
  const values = reasons.map((r) => r.value)

  const schema = z.object({
    name: z.string().trim().min(2, "Please write your name.").max(100, "Please keep your name under 100 characters."),
    email: z.string().trim().min(1, "Please add your email, so we can reply.").email("That email address looks incomplete. Check for typos."),
    organization: z.string().trim().max(120, "Please keep this under 120 characters.").optional(),
    reason: z.enum(values, { errorMap: () => ({ message: "Choose what your message is about." }) }),
    message: z.string().trim().min(20, "Tell us a little more, at least 20 characters.").max(maxLength, `Please keep it under ${maxLength} characters.`),
    website: z.string().optional(),
  })

  const { register, control, handleSubmit, watch, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", organization: "", reason: undefined, message: "", website: "" },
  })
  const messageLength = (watch("message") || "").length

  useEffect(() => {
    if (state === "error") errorRef.current?.focus()
  }, [state])

  const submit = async (v) => {
    const first = v.name.trim().split(" ")[0]
    if (v.website) {
      // Bots fill the hidden field: pretend it worked and store nothing.
      setSentTo({ name: first, email: v.email })
      setState("sent")
      return
    }
    setState("sending")
    try {
      await onSubmit({
        name: v.name.trim(),
        email: v.email.trim(),
        organization: v.organization?.trim() || "",
        reason: v.reason,
        message: v.message.trim(),
        source_page: typeof window !== "undefined" ? window.location.pathname : "",
      })
      setSentTo({ name: first, email: v.email.trim() })
      setState("sent")
      reset()
    } catch (err) {
      console.error("Contact form failed", err)
      setState("error")
    }
  }

  if (state === "sent") {
    return (
      <FormSuccess title={`Thank you${sentTo.name ? `, ${sentTo.name}` : ""}. Your message is with us.`} action={<Button variant="outline" onClick={() => setState("idle")}>Send another message</Button>}>
        We will reply to <span className="font-semibold text-fg">{sentTo.email}</span> within a few working days.
        {email && (
          <>
            {" "}If it is urgent, you can also write to <a className="link-u" href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </FormSuccess>
    )
  }

  const sending = state === "sending"
  return (
    <form onSubmit={handleSubmit(submit)} noValidate aria-describedby="contact-form-note" className="flex flex-col gap-7">
      {state === "error" && (
        <FormAlert ref={errorRef} title="Your message was not sent.">
          Something went wrong on our side. Your text is still here, so you can try again
          {email && (
            <>
              , or email us at <a className="link-u" href={`mailto:${email}`}>{email}</a>
            </>
          )}
          .
        </FormAlert>
      )}
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Name" required error={errors.name?.message}>
          <Input autoComplete="name" {...register("name")} />
        </Field>
        <Field label="Email" required error={errors.email?.message}>
          <Input type="email" inputMode="email" autoComplete="email" {...register("email")} />
        </Field>
      </div>
      <Field label="Organization or business" optional error={errors.organization?.message}>
        <Input autoComplete="organization" {...register("organization")} />
      </Field>
      <Controller
        name="reason"
        control={control}
        render={({ field }) => (
          <RadioTiles
            legend="What is this about?"
            required
            options={reasons}
            value={field.value}
            onValueChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.reason?.message}
          />
        )}
      />
      <Field label="Message" required maxLength={maxLength} count={messageLength} error={errors.message?.message}>
        <Textarea rows={6} placeholder="What are you working on, and what is getting in the way?" {...register("message")} />
      </Field>
      <Honeypot {...register("website")} />
      <div className="flex flex-col gap-4 border-t-2 border-divider pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-sm text-fg-2">
          {note}
        </p>
        <Button type="submit" variant="accent" size="lg" disabled={sending} aria-busy={sending} className="shrink-0">
          {sending ? "Sending..." : submitLabel}
        </Button>
      </div>
    </form>
  )
}
