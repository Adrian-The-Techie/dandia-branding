'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { CheckCircle2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { site } from '@/site';
import { sendEnquiry } from '@/lib/cms';
import Reveal from './ui/Reveal';
import { whatsappHref } from './ui/whatsapp';

const ContactSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  subject: Yup.string().required('Subject is required'),
  message: Yup.string().required('Message is required').min(10, 'Message should be at least 10 characters'),
});

type Status = { type: 'success' | 'error' | null; message: string };

/** Contact channels + enquiry form (SMS Contact styling). Posts to Strapi `enquiries`. */
export default function ContactSection({ id }: { id?: string }) {
  const { contact, contactIntro: intro } = site;
  const [status, setStatus] = useState<Status>({ type: null, message: '' });

  const channels = [
    { icon: Mail, label: 'Email us', value: contact.email, href: `mailto:${contact.email}` },
    contact.whatsapp && { icon: MessageCircle, label: 'WhatsApp', value: `+${contact.whatsapp}`, href: whatsappHref(contact.whatsapp) },
    { icon: MapPin, label: 'Visit us', value: contact.address },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string }[];

  return (
    <section id={id} className="dx-section bg-brand-50 scroll-mt-20">
      <div className="dx-container grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <span className="dx-eyebrow">{intro.eyebrow}</span>
          <h2 className="dx-h2 mt-5 text-ink">{intro.title}</h2>
          <p className="dx-lead mt-5">{intro.subtitle}</p>
          <ul className="mt-10 space-y-4">
            {channels.map(c => {
              const body = (
                <>
                  <span className="dx-icon"><c.icon size={20} aria-hidden /></span>
                  <span>
                    <span className="block text-sm text-muted">{c.label}</span>
                    <span className="block font-semibold text-ink break-all">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                       className="flex items-center gap-4 group hover:[&_.dx-icon]:bg-brand hover:[&_.dx-icon]:text-white">{body}</a>
                  ) : <div className="flex items-center gap-4">{body}</div>}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="dx-card dx-bracket p-8 lg:p-10 shadow-[0_30px_60px_-34px_rgba(10,102,194,0.45)]">
            <h3 className="text-2xl font-bold text-ink">Send us a message</h3>

            {status.type === 'success' && (
              <div role="status" className="mt-6 p-4 rounded-xl bg-green-50 text-green-800 border border-green-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden /><p>{status.message}</p>
              </div>
            )}
            {status.type === 'error' && (
              <div role="alert" className="mt-6 p-4 rounded-xl bg-accent-100 text-accent-600 border border-accent/20">
                <p>{status.message}</p>
              </div>
            )}

            <Formik
              initialValues={{ name: '', email: '', subject: '', message: '' }}
              validationSchema={ContactSchema}
              onSubmit={async (values, { setSubmitting, resetForm }) => {
                setStatus({ type: null, message: '' });
                try {
                  const res = await sendEnquiry(site.platform, values);
                  if (res.ok) {
                    setStatus({ type: 'success', message: 'Thank you! Your message has been sent. We will get back to you soon.' });
                    resetForm();
                  } else {
                    setStatus({ type: 'error', message: res.error || 'Something went wrong. Please try again later.' });
                  }
                } catch {
                  setStatus({ type: 'error', message: 'Failed to send message. Please check your connection and try again.' });
                }
                setSubmitting(false);
              }}
            >
              {({ isSubmitting }) => (
                <Form className="mt-8 space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FieldRow name="name" label="Your name" placeholder="Jane Wanjiku" />
                    <FieldRow name="email" type="email" label="Email address" placeholder="jane@company.co.ke" />
                  </div>
                  <FieldRow name="subject" label="Subject" placeholder="How can we help?" />
                  <FieldRow name="message" label="Message" placeholder="Tell us about your project…" textarea />
                  <button type="submit" disabled={isSubmitting} className="dx-btn dx-btn-primary w-full sm:w-auto">
                    {isSubmitting ? 'Sending…' : <>Send message <Send size={17} className="dx-arrow" aria-hidden /></>}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FieldRow({ name, label, placeholder, type = 'text', textarea = false }: {
  name: string; label: string; placeholder: string; type?: string; textarea?: boolean;
}) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="block text-sm font-medium text-ink/80 mb-2">{label}</label>
      <Field
        id={`contact-${name}`} name={name} type={textarea ? undefined : type}
        as={textarea ? 'textarea' : undefined} rows={textarea ? 5 : undefined}
        placeholder={placeholder} className={`dx-input ${textarea ? 'resize-none' : ''}`}
      />
      <ErrorMessage name={name} component="p" className="text-accent-600 text-sm mt-1.5" />
    </div>
  );
}
