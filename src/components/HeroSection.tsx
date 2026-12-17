import { forwardRef, useState } from 'react';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  TEMP_PRESETS,
  tempColorClassFor,
  tempLabelFor,
} from '../data/content';
import { CopyButton } from './CopyNumberButton';
import { PhoneIcon } from './Icons';

export const HeroSection = forwardRef<HTMLDivElement>(function HeroSection(_, ref) {
  const [temp, setTemp] = useState<number>(95);

  return (
    <div className="hero" id="hero" ref={ref}>
      <div className="wrap">
        <div>
          <div className="hero-top">
            <span className="place">Las Cruces, New Mexico</span>
            <span className="rating">
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>{' '}
              5.0 · 35 Google reviews
            </span>
          </div>
          <h1>
            Too hot?
            <br />
            <span className="outline">Get</span> <span className="kool">2Kool.</span>
          </h1>
          <p className="hero-sub">
            <strong>Refrigeration and HVAC service in Las Cruces.</strong> When the cooler climbs
            or the AC quits, call or text and talk to the people who do the work.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-call" href={PHONE_TEL}>
              <PhoneIcon />
              Call {PHONE_DISPLAY}
            </a>
            <a className="btn btn-ghost-d" href="#book">
              Book service
            </a>
            <CopyButton textToCopy={PHONE_DISPLAY} idleLabel="Copy number" />
          </div>
        </div>

        <div className="hero-side">
          <div className="dial-card">
            <div className="dial-head">
              <p>Drag the temperature</p>
              <p aria-hidden="true">❄ °F</p>
            </div>
            <div className={`temp-read ${tempColorClassFor(temp)}`}>
              <span>{temp}</span>
              <small>°F</small>
            </div>
            <p className="temp-label">{tempLabelFor(temp)}</p>
            <input
              className="temp-slider"
              type="range"
              min={32}
              max={105}
              step={1}
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              aria-label="Temperature in degrees Fahrenheit"
            />
            <div className="ticks" aria-hidden="true">
              <span>32°</span>
              <span>38° cooler</span>
              <span>72° comfort</span>
              <span>105°</span>
            </div>
            <div className="preset-row" role="group" aria-label="Temperature presets">
              {TEMP_PRESETS.map((preset) => (
                <button
                  key={preset.temp}
                  className="preset"
                  type="button"
                  aria-pressed={temp === preset.temp}
                  onClick={() => setTemp(preset.temp)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <figure className="hero-photo">
            <img
              src="/images/hero-ac.jpg"
              alt="Technician servicing an outdoor air conditioning condenser unit"
              width={1200}
              height={1239}
            />
            <figcaption className="photo-tag">
              <b>72°</b> Concept photo — replace with a 2Kool job photo
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
});
