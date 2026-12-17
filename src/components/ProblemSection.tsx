import { useState } from 'react';
import { PHONE_RAW, PHONE_TEL, SYMPTOMS, SymptomKey } from '../data/content';
import { BoltIcon, SnowflakeIcon, ThermometerIcon } from './Icons';

function SymptomIcon({ id }: { id: SymptomKey }) {
  if (id === 'warm') return <ThermometerIcon />;
  if (id === 'cooler') return <SnowflakeIcon />;
  return <BoltIcon />;
}

export function ProblemSection() {
  const [selectedId, setSelectedId] = useState<SymptomKey>('warm');
  const active = SYMPTOMS.find((item) => item.id === selectedId) ?? SYMPTOMS[0];
  const smsHref = `sms:+1${PHONE_RAW}?&body=${encodeURIComponent(active.sms)}`;

  return (
    <section className="page-section" id="problem">
      <div className="wrap">
        <p className="eyebrow">What&apos;s it doing?</p>
        <h2>
          Warm air<span className="deg">.</span> Rising temps<span className="deg">.</span>
          <br />
          Pick your problem<span className="deg">.</span>
        </h2>
        <p className="lede mt-[18px]">
          Tap the symptom that matches. We&apos;ll tell you what to check first, and set up the
          text for you.
        </p>

        <div className="symptoms" role="group" aria-label="Choose a symptom">
          {SYMPTOMS.map((item) => (
            <button
              key={item.id}
              className="symptom"
              type="button"
              aria-pressed={item.id === selectedId}
              onClick={() => setSelectedId(item.id)}
            >
              <SymptomIcon id={item.id} />
              <span>
                <b>{item.label}</b>
                <span>{item.shortDesc}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="symptom-answer" aria-live="polite">
          <h3>
            {active.title}
            <span>°</span>
          </h3>
          <p>{active.text}</p>
          <div className="row">
            <a className="btn btn-call" href={smsHref}>
              Text this problem
            </a>
            <a className="btn btn-ghost-d" href={PHONE_TEL}>
              Call instead
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
