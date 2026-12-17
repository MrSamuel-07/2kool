import { FormEvent, RefObject, useRef, useState } from 'react';
import {
  PHONE_DISPLAY,
  PHONE_RAW,
  PHONE_TEL,
  SERVICE_CHIPS,
  ServiceName,
} from '../data/content';
import { CopyButton } from './CopyNumberButton';

interface BookingSectionProps {
  selectedService: ServiceName;
  onSelectService: (service: ServiceName) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onFormFocusChange: (focused: boolean) => void;
}

export function BookingSection({
  selectedService,
  onSelectService,
  nameInputRef,
  onFormFocusChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [nameErr, setNameErr] = useState(false);
  const [phoneErr, setPhoneErr] = useState(false);
  const [preparedBody, setPreparedBody] = useState<string | null>(null);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const preparedBoxRef = useRef<HTMLDivElement>(null);
  const blurTimerRef = useRef<number | null>(null);

  const handleFocusIn = () => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    }
    onFormFocusChange(true);
  };

  const handleFocusOut = () => {
    blurTimerRef.current = window.setTimeout(() => {
      onFormFocusChange(false);
    }, 120);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMsg = message.trim();
    const digits = trimmedPhone.replace(/\D/g, '');

    const hasName = trimmedName.length > 0;
    const hasValidPhone = digits.length >= 10;

    setNameErr(!hasName);
    setPhoneErr(!hasValidPhone);

    if (!hasName || !hasValidPhone) {
      setPreparedBody(null);
      if (!hasName) {
        nameInputRef.current?.focus();
      } else {
        phoneInputRef.current?.focus();
      }
      return;
    }

    const lines = [
      `Hi 2Kool, this is ${trimmedName} in Las Cruces.`,
      `I need: ${selectedService}.`,
      trimmedMsg ? `What's happening: ${trimmedMsg}` : null,
      `My number: ${trimmedPhone}. Please contact me to schedule.`,
    ].filter((line): line is string => Boolean(line));

    setPreparedBody(lines.join('\n'));
    window.requestAnimationFrame(() => {
      preparedBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const smsHref = preparedBody
    ? `sms:+1${PHONE_RAW}?&body=${encodeURIComponent(preparedBody)}`
    : `sms:+1${PHONE_RAW}`;

  return (
    <section className="page-section" id="book">
      <div className="wrap book-grid">
        <div>
          <p className="eyebrow">Service area</p>
          <p className="area-big">
            Las
            <br />
            Cruces<span>, NM</span>
          </p>
          <p className="lede mt-5">
            2Kool serves Las Cruces, New Mexico. Outside the city? Call or text{' '}
            <strong>{PHONE_DISPLAY}</strong> and ask — don&apos;t assume either way.
          </p>
          <p className="lede">Prefer to skip the form? A call or a plain text works just as well.</p>
          <div className="hero-ctas mt-[10px]">
            <a className="btn btn-dark" href={PHONE_TEL}>
              Call now
            </a>
            <CopyButton
              textToCopy={PHONE_DISPLAY}
              idleLabel="Copy number"
              className="copy-num copy-num-blue"
            />
          </div>
        </div>

        <form
          className="book-form"
          id="bookForm"
          noValidate
          onSubmit={handleSubmit}
          onFocus={handleFocusIn}
          onBlur={handleFocusOut}
        >
          <h3>Book service°</h3>
          <p className="form-sub">
            Fill this in and we&apos;ll prepare a text to 2Kool. You review it and hit send in
            your messages app.
          </p>

          <div className="field">
            <label htmlFor="fName">Your name</label>
            <input
              ref={nameInputRef}
              type="text"
              id="fName"
              name="name"
              autoComplete="name"
              placeholder="e.g. Maria Gonzalez"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameErr && e.target.value.trim()) setNameErr(false);
              }}
            />
            {nameErr && <p className="err">Please add your name.</p>}
          </div>

          <div className="field">
            <label htmlFor="fPhone">Your phone</label>
            <input
              ref={phoneInputRef}
              type="tel"
              id="fPhone"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              placeholder="575-555-0123"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (phoneErr && e.target.value.replace(/\D/g, '').length >= 10) {
                  setPhoneErr(false);
                }
              }}
            />
            {phoneErr && (
              <p className="err">Please add a valid phone number (at least 10 digits).</p>
            )}
          </div>

          <div className="field">
            <label id="serviceLabel">What do you need?</label>
            <div className="chips" role="group" aria-labelledby="serviceLabel">
              {SERVICE_CHIPS.map((service) => (
                <button
                  key={service}
                  className="chip"
                  type="button"
                  aria-pressed={selectedService === service}
                  onClick={() => onSelectService(service)}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="fMsg">
              What&apos;s happening?{' '}
              <span className="font-medium text-[var(--muted)]">(optional)</span>
            </label>
            <textarea
              id="fMsg"
              name="message"
              placeholder="e.g. Walk-in cooler is at 52° and climbing since this morning."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button className="btn btn-call w-full" type="submit">
            Prepare my text to 2Kool
          </button>
          <p className="consent">
            By preparing this text you agree to be contacted about your request by call or text at
            the number you provide. Message and data rates may apply. Reply STOP to opt out of
            texts.
          </p>

          {preparedBody && (
            <div className="prepared" ref={preparedBoxRef} aria-live="polite">
              <h4>Your text is ready°</h4>
              <pre>{preparedBody}</pre>
              <div className="row">
                <a className="btn btn-dark" href={smsHref}>
                  Open in messages
                </a>
                <CopyButton textToCopy={preparedBody} idleLabel="Copy request" className="btn" />
              </div>
              <p className="consent">
                Nothing is sent until you tap send in your messages app. If the link doesn&apos;t
                open, copy the request and text it to {PHONE_DISPLAY}.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
