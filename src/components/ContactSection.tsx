import { type FormEvent, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteContent';

interface PreparedRequest {
  url: string;
  messageText: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedRequest | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError(null);
    setCopied(false);

    const lines = [
      'Hello M.E Boilers, I would like to request a quote / callback:',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Service: ${service}`,
    ];

    if (trimmedMessage) {
      lines.push(`Details: ${trimmedMessage}`);
    }

    const messageText = lines.join('\n');
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageText
    )}`;

    setPrepared({ url, messageText });
  }

  async function handleCopy() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-surface-container py-section border-t border-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary text-balance">
              Get a Fast Quote or 24/7 Callout
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Call directly for emergencies or send your job details to open a pre-filled WhatsApp message with our Daubhill team.
            </p>
          </div>

          <div className="bg-surface rounded-md border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md">
              <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-body text-title-md text-primary">Service Area</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {BUSINESS_INFO.serviceArea}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-body text-title-md text-primary">Operating Hours</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {BUSINESS_INFO.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-body text-title-md text-primary">Phone / WhatsApp</h3>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-body text-label-lg text-secondary hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            id="whatsapp-quote-form"
            onSubmit={handleSubmit}
            noValidate
            className="bg-surface rounded-md border border-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-md"
          >
            <h3 className="font-headline text-headline-md text-primary">
              Quick Quote / Callback Request
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-body text-label-md text-primary">Name</span>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Your full name"
                  className="w-full rounded-brand border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-body text-label-md text-primary">Phone Number</span>
                <div className="relative flex items-center">
                  <Phone
                    aria-hidden="true"
                    className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="+44 7400 000000"
                    className="w-full rounded-brand border border-outline-variant bg-surface pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary tabular-nums"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-md text-primary">Service Needed</span>
              <select
                id="quote-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-brand border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-md text-primary">Message</span>
              <textarea
                id="quote-message"
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us briefly about your boiler, gas appliance, or plumbing issue..."
                className="w-full rounded-brand border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-y"
              />
            </label>

            {error && (
              <p role="alert" className="font-body text-label-md text-error">
                {error}
              </p>
            )}

            <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-brand bg-secondary text-on-secondary font-body text-label-lg shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-opacity duration-state-change ease-state-change cursor-pointer"
              >
                <Send className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Send Request via WhatsApp</span>
              </button>
              <span className="font-body text-label-sm text-on-surface-variant tabular-nums">
                Opens WhatsApp chat to {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>

            {prepared && (
              <div
                role="status"
                aria-live="polite"
                className="mt-gutter-xs pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm"
              >
                <p className="font-body text-body-md text-primary font-medium">
                  Your WhatsApp quote message is ready to send.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <a
                    href={prepared.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-brand bg-whatsapp-green text-on-primary font-body text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-brand border border-outline-variant bg-surface-container text-primary font-body text-label-md hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-whatsapp-green shrink-0" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
