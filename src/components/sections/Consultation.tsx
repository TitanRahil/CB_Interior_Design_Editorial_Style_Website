import { useRef, useState, type FormEvent } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { PROJECT_TYPES, STUDIO_CONTACT } from '../../data/studio';
import { gsap, MOTION_TOKENS, prefersReducedMotion, SplitText } from '../../lib/motion';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; text: string }
  | { status: 'unconfigured'; mailtoHref: string }
  | { status: 'error'; text: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  projectType: PROJECT_TYPES[0],
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone.trim() && values.phone.trim().length < 7) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!values.projectType.trim()) {
    errors.projectType = 'Please select a project type.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please share a brief overview of your project.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please include a few more details (at least 10 characters).';
  }

  return errors;
}

export function Consultation() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const darkHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const darkCopyRef = useRef<HTMLParagraphElement | null>(null);
  const darkMetaRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const formGroups = formRef.current
        ? Array.from(formRef.current.querySelectorAll<HTMLElement>('[data-form-reveal]'))
        : [];

      if (prefersReducedMotion()) {
        gsap.from(
          [darkHeadingRef.current, darkCopyRef.current, darkMetaRef.current, ...formGroups].filter(
            Boolean
          ),
          {
            opacity: 0,
            duration: 0.35,
            stagger: 0.04,
            ease: 'power1.out',
            clearProps: 'opacity',
            scrollTrigger: { trigger: section, start: 'top 85%', once: true },
          }
        );
        return;
      }

      const headingSplit = darkHeadingRef.current
        ? SplitText.create(darkHeadingRef.current, { type: 'lines', mask: 'lines' })
        : null;

      if (headingSplit?.lines.length) {
        gsap.from(headingSplit.lines, {
          yPercent: 110,
          duration: MOTION_TOKENS.textDuration,
          stagger: MOTION_TOKENS.stagger,
          ease: MOTION_TOKENS.easeOut,
          clearProps: 'transform',
          scrollTrigger: { trigger: darkHeadingRef.current, start: 'top 85%', once: true },
        });
      }

      if (darkCopyRef.current) {
        gsap.from(darkCopyRef.current, {
          opacity: 0,
          y: 18,
          duration: MOTION_TOKENS.textDuration,
          ease: MOTION_TOKENS.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: darkCopyRef.current, start: 'top 85%', once: true },
        });
      }

      if (darkMetaRef.current) {
        gsap.from(darkMetaRef.current, {
          opacity: 0,
          y: 16,
          duration: MOTION_TOKENS.textDuration,
          ease: MOTION_TOKENS.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: darkMetaRef.current, start: 'top 88%', once: true },
        });
      }

      if (formGroups.length) {
        gsap.from(formGroups, {
          opacity: 0,
          y: 18,
          duration: MOTION_TOKENS.textDuration,
          stagger: MOTION_TOKENS.stagger,
          ease: MOTION_TOKENS.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: formRef.current, start: 'top 85%', once: true },
        });
      }

      return () => {
        headingSplit?.revert();
      };
    },
    { scope: sectionRef }
  );

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = STUDIO_CONTACT.formEndpoint;
    if (!endpoint) {
      const subject = encodeURIComponent(
        `Consultation Inquiry — ${values.projectType} (${values.name.trim()})`
      );
      const body = encodeURIComponent(
        [
          `Name: ${values.name.trim()}`,
          `Email: ${values.email.trim()}`,
          values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
          `Project Type: ${values.projectType}`,
          '',
          values.message.trim(),
        ]
          .filter(Boolean)
          .join('\n')
      );
      setSubmitState({
        status: 'unconfigured',
        mailtoHref: `mailto:${STUDIO_CONTACT.email}?subject=${subject}&body=${body}`,
      });
      return;
    }

    try {
      setSubmitState({ status: 'submitting' });
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error('Submission failed');
      }

      setValues(INITIAL_VALUES);
      setSubmitState({
        status: 'success',
        text: 'Thank you. Your consultation request has been received.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        text: `Unable to send your request online right now. Please email us directly at ${STUDIO_CONTACT.email}.`,
      });
    }
  };

  const inputBase =
    'w-full bg-transparent border-b border-taupe/45 py-3 font-sans text-[15px] text-espresso placeholder:text-charcoal/40 focus:outline-none rounded-none';

  const focusUnderline = (fieldName: string) => (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-[1.5px] w-full bg-espresso origin-left transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] -mt-[1px] ${
        focusedField === fieldName ? 'scale-x-100' : 'scale-x-0'
      }`}
    />
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact and Consultation"
      className="bg-ivory text-charcoal border-t border-taupe/25"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT: Deep Espresso Invitation Panel */}
        <div className="lg:col-span-5 bg-espresso text-ivory px-6 sm:px-10 lg:px-14 xl:px-16 py-20 md:py-28 flex flex-col justify-between">
          <div className="space-y-6 max-w-md">
            <p className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-taupe">
              06 &nbsp;/&nbsp; CONSULTATION
            </p>
            <h2
              ref={darkHeadingRef}
              className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.01em] text-ivory"
            >
              Let’s Create Something Meaningful.
            </h2>
            <p ref={darkCopyRef} className="font-sans text-[15px] leading-[1.8] text-stone/80">
              We welcome inquiries for full-home residential design, renovations, and curated
              interiors in Miami and select destinations. Share your timeline and vision to begin
              the conversation.
            </p>
          </div>

          <div ref={darkMetaRef} className="pt-12 mt-12 border-t border-ivory/15 space-y-5">
            <div>
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-taupe mb-1.5">
                Studio Location
              </p>
              <p className="inline-flex items-center gap-2 font-sans text-[14.5px] text-ivory">
                <MapPin className="w-4 h-4 stroke-[1.5] text-taupe" aria-hidden="true" />
                <span>{STUDIO_CONTACT.location}</span>
              </p>
            </div>

            <div>
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-taupe mb-1.5">
                Direct Email
              </p>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="inline-flex items-center gap-2 font-sans text-[14.5px] text-ivory hover:text-stone transition-colors break-all"
              >
                <Mail className="w-4 h-4 stroke-[1.5] text-taupe shrink-0" aria-hidden="true" />
                <span>{STUDIO_CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: Warm Ivory Consultation Form */}
        <div className="lg:col-span-7 bg-ivory px-6 sm:px-10 lg:px-14 xl:px-20 py-20 md:py-28 flex items-center">
          <div className="w-full max-w-2xl">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div data-form-reveal>
                  <label
                    htmlFor="consult-name"
                    className="block font-sans text-[10px] tracking-[0.24em] uppercase text-taupe mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="consult-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'consult-name-error' : undefined}
                    className={inputBase}
                  />
                  {focusUnderline('name')}
                  {errors.name && (
                    <p
                      id="consult-name-error"
                      className="mt-1.5 font-sans text-[12px] text-[#8b3a2b]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div data-form-reveal>
                  <label
                    htmlFor="consult-email"
                    className="block font-sans text-[10px] tracking-[0.24em] uppercase text-taupe mb-1"
                  >
                    Email *
                  </label>
                  <input
                    id="consult-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'consult-email-error' : undefined}
                    className={inputBase}
                  />
                  {focusUnderline('email')}
                  {errors.email && (
                    <p
                      id="consult-email-error"
                      className="mt-1.5 font-sans text-[12px] text-[#8b3a2b]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div data-form-reveal>
                  <label
                    htmlFor="consult-phone"
                    className="block font-sans text-[10px] tracking-[0.24em] uppercase text-taupe mb-1"
                  >
                    Phone (Optional)
                  </label>
                  <input
                    id="consult-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+1 (305) 000-0000"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'consult-phone-error' : undefined}
                    className={inputBase}
                  />
                  {focusUnderline('phone')}
                  {errors.phone && (
                    <p
                      id="consult-phone-error"
                      className="mt-1.5 font-sans text-[12px] text-[#8b3a2b]"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div data-form-reveal>
                  <label
                    htmlFor="consult-type"
                    className="block font-sans text-[10px] tracking-[0.24em] uppercase text-taupe mb-1"
                  >
                    Project Type
                  </label>
                  <select
                    id="consult-type"
                    name="projectType"
                    value={values.projectType}
                    onFocus={() => setFocusedField('projectType')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    aria-invalid={Boolean(errors.projectType)}
                    className={`${inputBase} cursor-pointer`}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-ivory text-espresso">
                        {type}
                      </option>
                    ))}
                  </select>
                  {focusUnderline('projectType')}
                </div>
              </div>

              <div data-form-reveal>
                <label
                  htmlFor="consult-message"
                  className="block font-sans text-[10px] tracking-[0.24em] uppercase text-taupe mb-1"
                >
                  Project Details *
                </label>
                <textarea
                  id="consult-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell us about your residence, location, timeline, and vision..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'consult-message-error' : undefined}
                  className={`${inputBase} resize-y min-h-[130px]`}
                />
                {focusUnderline('message')}
                {errors.message && (
                  <p
                    id="consult-message-error"
                    className="mt-1.5 font-sans text-[12px] text-[#8b3a2b]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.status === 'unconfigured' && (
                <div
                  role="status"
                  className="border border-taupe/50 bg-stone/50 p-5 space-y-2.5 text-[13.5px] leading-relaxed text-espresso"
                >
                  <p className="font-medium">
                    Your inquiry details passed validation, but online form delivery is not yet
                    connected to a live endpoint.
                  </p>
                  <p className="text-charcoal/80">
                    You can send your inquiry directly via email with your message pre-filled:
                  </p>
                  <a
                    href={submitState.mailtoHref}
                    className="inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-espresso underline underline-offset-4 hover:text-charcoal/70"
                  >
                    <span>Open Email to {STUDIO_CONTACT.email}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="border border-espresso/40 bg-stone/50 p-5 text-[14px] text-espresso"
                >
                  {submitState.text}
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="border border-[#8b3a2b]/40 bg-[#8b3a2b]/5 p-5 text-[14px] text-[#8b3a2b]"
                >
                  {submitState.text}
                </div>
              )}

              <div data-form-reveal className="pt-2">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso text-ivory hover:bg-charcoal disabled:opacity-60 transition-colors px-9 py-4 font-sans text-[11px] font-medium tracking-[0.2em] uppercase"
                >
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Request Consultation'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
