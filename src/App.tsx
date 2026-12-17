/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { CopyButton } from './components/CopyNumberButton';
import { HeroSection } from './components/HeroSection';
import {
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  FlameIcon,
  PhoneIcon,
  SnowflakeIcon,
  SunIcon,
} from './components/Icons';
import { LegalModal, LegalModalType } from './components/LegalModal';
import { ProblemSection } from './components/ProblemSection';
import {
  DEFAULT_SMS_HREF,
  FAQS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES,
  ServiceName,
  STEPS,
  WHY_CHECKS,
} from './data/content';

function ServiceIcon({ icon }: { icon: 'snowflake' | 'sun' | 'flame' }) {
  if (icon === 'snowflake') return <SnowflakeIcon />;
  if (icon === 'sun') return <SunIcon />;
  return <FlameIcon />;
}

export default function App() {
  const [showConceptBar, setShowConceptBar] = useState(true);
  const [selectedService, setSelectedService] = useState<ServiceName>('Refrigeration');
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);
  const [heroGone, setHeroGone] = useState(false);
  const [formFocused, setFormFocused] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    if (!('IntersectionObserver' in window)) {
      setHeroGone(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setHeroGone(!entries[0].isIntersecting);
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(heroEl);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const handleBookService = (service: ServiceName) => {
    setSelectedService(service);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 650);
  };

  const showDock = heroGone && !formFocused && activeModal === null;

  return (
    <>
      {showConceptBar && (
        <div className="concept" id="conceptBar">
          <div className="wrap">
            <p>
              Concept preview for 2Kool Refrigeration. Photos are placeholders — license number
              and hours to be confirmed before launch.
            </p>
            <button
              type="button"
              aria-label="Dismiss concept preview note"
              onClick={() => setShowConceptBar(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="wrap header-in">
          <a className="brand" href="#top" aria-label="2Kool Refrigeration, Las Cruces — home">
            <span className="mark" aria-hidden="true">
              2
            </span>
            <span>
              <b>
                2<span>KOOL</span>
              </b>
              <small>Refrigeration · Las Cruces</small>
            </span>
          </a>
          <nav className="main" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#proof">Reviews</a>
            <a href="#book">Book service</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn btn-call header-call" href={PHONE_TEL}>
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main id="top">
        <HeroSection ref={heroRef} />

        {/* TRUST */}
        <div className="trust" aria-label="Quick facts">
          <div className="wrap">
            <div>
              <b>5.0 ★</b>
              <span>35 Google reviews</span>
            </div>
            <div>
              <b>Las Cruces</b>
              <span>Serving Las Cruces, NM</span>
            </div>
            <div>
              <b>Refrigeration</b>
              <span>Plus heating &amp; cooling</span>
            </div>
            <div>
              <b>Call / Text</b>
              <span>{PHONE_DISPLAY}</span>
            </div>
          </div>
        </div>

        <ProblemSection />

        {/* SERVICES */}
        <section className="page-section flush-top" id="services">
          <div className="wrap">
            <p className="eyebrow">Services</p>
            <h2>
              Cold is the job<span className="deg">.</span>
            </h2>
            <div className="services-grid">
              {SERVICES.map((svc) => (
                <article
                  key={svc.id}
                  className={`service${svc.featured ? ' featured' : ''}`}
                >
                  <ServiceIcon icon={svc.icon} />
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                  <ul>
                    {svc.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <button
                    className={`btn ${svc.featured ? 'btn-call' : 'btn-dark'}`}
                    type="button"
                    onClick={() => handleBookService(svc.bookValue)}
                  >
                    {svc.buttonLabel}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SPLIT */}
        <section className="page-section dark">
          <div className="wrap split">
            <figure className="split-photo">
              <img
                src="/images/cooler-gauges.jpg"
                alt="Technician checking refrigeration gauges on a commercial cooler"
                width={1400}
                height={990}
              />
              <figcaption className="photo-tag">
                <b>38°</b> Concept photo — replace with a 2Kool job photo
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow">Why 2Kool</p>
              <h2>
                One call for the cold stuff<span className="deg">.</span>
              </h2>
              <p className="lede mt-[18px]">
                Most shops do HVAC or refrigeration. 2Kool does both, right here in Las Cruces —
                so one number covers the cooler, the AC, and the heat.
              </p>
              <ul className="checks">
                {WHY_CHECKS.map((item) => (
                  <li key={item.title}>
                    <CheckIcon />
                    <span>
                      <b>{item.title}</b>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-call" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">How it works</p>
            <h2>
              Three steps to cold<span className="deg">.</span>
            </h2>
            <div className="steps">
              {STEPS.map((step) => (
                <div className="step" key={step.num}>
                  <div className="n">
                    {step.num}
                    <sup>°</sup>
                  </div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className="page-section dark" id="proof">
          <div className="wrap proof-grid">
            <div>
              <p className="eyebrow">Google reviews</p>
              <div className="big-score">
                <div className="score">5.0</div>
                <div className="meta">
                  <div className="stars" aria-hidden="true">
                    ★★★★★
                  </div>
                  <p>35 Google reviews</p>
                </div>
              </div>
              <h2 className="mt-[18px]">
                Las Cruces rates it cold<span className="deg">.</span>
              </h2>
            </div>
            <div className="proof-note">
              <p>
                <b>Real count, nothing dressed up.</b> 2Kool Refrigeration holds a 5.0 rating across
                35 Google reviews. No invented testimonials here — check the listing, then call or
                text <b>{PHONE_DISPLAY}</b> and judge the work yourself.
              </p>
              <p className="mt-[14px]">
                On Instagram: <b>@2koolrefrigeration</b>
              </p>
            </div>
          </div>
        </section>

        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          nameInputRef={nameInputRef}
          onFormFocusChange={setFormFocused}
        />

        {/* FAQ */}
        <section className="page-section flush-top" id="faq">
          <div className="wrap">
            <p className="eyebrow">Questions</p>
            <h2>
              Before you call<span className="deg">.</span>
            </h2>
            <div className="faq">
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL */}
        <section className="page-section dark final">
          <div className="wrap">
            <h2>
              Get back
              <br />
              to <span className="kool">2Kool°</span>
            </h2>
            <p className="lede mt-5">
              Refrigeration and HVAC service in Las Cruces, NM. One call or text starts it.
            </p>
            <div className="row">
              <a className="btn btn-call" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
              <a className="btn btn-ghost-d" href="#book">
                Book service
              </a>
              <CopyButton textToCopy={PHONE_DISPLAY} idleLabel="Copy number" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap foot-grid">
          <div>
            <a className="brand" href="#top" aria-label="2Kool Refrigeration — back to top">
              <span className="mark" aria-hidden="true">
                2
              </span>
              <span>
                <b>
                  2<span>KOOL</span>
                </b>
                <small>Refrigeration · Las Cruces</small>
              </span>
            </a>
            <p className="mt-[18px] mb-0">
              Refrigeration and HVAC service in Las Cruces, NM.
              <br />
              Call or text <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> · Instagram @2koolrefrigeration
            </p>
          </div>

          <div>
            <p className="license">
              New Mexico license #: <strong className="text-[var(--ice)]">to be confirmed</strong>
              <br />
              <span className="text-[0.88rem]">
                Placeholder — add the license number before this site goes live.
              </span>
            </p>
          </div>

          <div>
            <div className="foot-links">
              <button type="button" onClick={() => setActiveModal('privacy')}>
                Privacy Policy
              </button>
              <button type="button" onClick={() => setActiveModal('terms')}>
                Terms &amp; Conditions
              </button>
              <a href="#services">Services</a>
              <a href="#book">Book</a>
            </div>
            <p className="text-[0.88rem] mt-[14px]">
              Concept preview. Photos are placeholders to be replaced with 2Kool&apos;s own job
              photos.
            </p>
          </div>
        </div>
      </footer>

      {/* mobile dock */}
      <nav
        className={`dock${showDock ? ' show' : ''}`}
        id="dock"
        aria-label="Quick contact"
      >
        <a className="primary" href={PHONE_TEL} aria-label="Call 2Kool Refrigeration">
          <PhoneIcon />
        </a>
        <a href={DEFAULT_SMS_HREF} aria-label="Text 2Kool Refrigeration">
          <ChatIcon />
        </a>
        <a href="#book" aria-label="Book service">
          <CalendarIcon />
        </a>
      </nav>

      <LegalModal activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </>
  );
}

