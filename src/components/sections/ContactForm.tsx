'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FieldError = Partial<FormState>;

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FieldError {
    const e: FieldError = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldError]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) {
      setErrors(e2);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center animate-scale-in">
        <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary text-2xl">
          ✓
        </div>
        <h3 className="text-fg text-xl font-semibold font-inter">Message Sent!</h3>
        <p className="text-muted font-ibm text-sm max-w-xs">
          Thanks for reaching out. We&apos;ll get back to you within one business day.
        </p>
      </div>
    );
  }

  const inputBase =
    'w-full bg-surface border rounded-xl px-4 py-3 text-fg text-sm font-ibm placeholder:text-muted-dark transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30';

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="name"
          className="text-muted text-xs font-medium font-inter uppercase tracking-wider"
        >
          Your Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Jane Smith"
          value={form.name}
          onChange={handleChange}
          className={`${inputBase} ${errors.name ? 'border-red-500/60 focus:ring-red-500/30' : 'border-border focus:border-primary/50'}`}
        />
        {errors.name && <p className="text-red-400 text-xs font-ibm">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-muted text-xs font-medium font-inter uppercase tracking-wider"
        >
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="jane@company.com"
          value={form.email}
          onChange={handleChange}
          className={`${inputBase} ${errors.email ? 'border-red-500/60 focus:ring-red-500/30' : 'border-border focus:border-primary/50'}`}
        />
        {errors.email && <p className="text-red-400 text-xs font-ibm">{errors.email}</p>}
      </div>

      {/* Subject */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="subject"
          className="text-muted text-xs font-medium font-inter uppercase tracking-wider"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Project Inquiry"
          value={form.subject}
          onChange={handleChange}
          className={`${inputBase} ${errors.subject ? 'border-red-500/60 focus:ring-red-500/30' : 'border-border focus:border-primary/50'}`}
        />
        {errors.subject && <p className="text-red-400 text-xs font-ibm">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="message"
          className="text-muted text-xs font-medium font-inter uppercase tracking-wider"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your project, timeline, and goals..."
          value={form.message}
          onChange={handleChange}
          className={`${inputBase} resize-none ${errors.message ? 'border-red-500/60 focus:ring-red-500/30' : 'border-border focus:border-primary/50'}`}
        />
        {errors.message && <p className="text-red-400 text-xs font-ibm">{errors.message}</p>}
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Send Message →
      </Button>
    </form>
  );
}
