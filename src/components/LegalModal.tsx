import { useEffect, useRef } from 'react';
import { PHONE_DISPLAY } from '../data/content';

export type LegalModalType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ activeModal, onClose }: LegalModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeModal) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isPrivacy = activeModal === 'privacy';
  const titleId = isPrivacy ? 'privacyTitle' : 'termsTitle';

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card">
        <button
          ref={closeBtnRef}
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label={isPrivacy ? 'Close privacy policy' : 'Close terms and conditions'}
        >
          ✕
        </button>

        {isPrivacy ? (
          <>
            <h3 id="privacyTitle">Privacy Policy</h3>
            <p>
              This concept page does not collect or store your information on a server. The
              booking form prepares a text message on your own device, addressed to 2Kool
              Refrigeration at {PHONE_DISPLAY}. Nothing is sent until you choose to send that
              message from your messages app.
            </p>
            <p>
              If you call or text, the name, phone number, and job details you share are used to
              respond to your request and schedule service. Message and data rates may apply to
              texts. Reply STOP to opt out of text messages.
            </p>
            <p>
              This placeholder policy should be reviewed and replaced with the business&apos;s final
              policy before the site goes live.
            </p>
          </>
        ) : (
          <>
            <h3 id="termsTitle">Terms &amp; Conditions</h3>
            <p>
              This is a concept preview website for 2Kool Refrigeration in Las Cruces, NM. Photos
              are placeholders, and details such as the license number and business hours are to be
              confirmed before launch.
            </p>
            <p>
              Service availability, scheduling, and pricing are confirmed directly with the business
              by phone or text at {PHONE_DISPLAY}. Nothing on this page is a quote, a guarantee, or
              a promise of same-day service.
            </p>
            <p>
              These placeholder terms should be reviewed and replaced with the business&apos;s final
              terms before the site goes live.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
