import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageSquarePlus,
  Send,
  Star,
  X,
} from 'lucide-react';
import type { AppViewMode, StudioId } from '../types/promptforge';

interface FeedbackModalProps {
  open: boolean;
  viewMode: AppViewMode;
  activeStudio: StudioId;
  onClose: () => void;
}

type FeedbackCategory = 'love' | 'suggestion' | 'bug' | 'missing_template';

const CATEGORIES: { id: FeedbackCategory; label: string; hint: string }[] = [
  { id: 'love', label: 'What Worked Well', hint: 'Something that clicked or felt empowering' },
  { id: 'suggestion', label: 'Feature Idea', hint: 'An improvement that would make this even better' },
  { id: 'missing_template', label: 'Request Tile / SME', hint: 'A style, template, stack, or expert bot you want' },
  { id: 'bug', label: 'Confusing / Bug', hint: 'Anything unclear, awkward, or broken' },
];

const CONTEXT_LABELS: Record<string, string> = {
  guided: 'Guided Start',
  media: 'Image & Video Studio',
  ui: 'Software UI Design',
  engineering: 'Engineering Systems',
  templates: 'Prompt Templates',
  sme: 'SME Bot Personas',
};

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  open,
  viewMode,
  activeStudio,
  onClose,
}) => {
  const studioContext = viewMode === 'guided' ? 'guided' : activeStudio;

  const [category, setCategory] = useState<FeedbackCategory>('suggestion');
  const [rating, setRating] = useState<number>(5);
  const [message, setMessage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setSubmittedId(null);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setError('Please share at least a short sentence so we know how to improve.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          rating,
          message: trimmed,
          studio: studioContext,
          contactEmail: contactEmail.trim() || undefined,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(data.error || 'Could not send feedback right now.');
      }
      setSubmittedId(data.id || 'saved');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send feedback right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="overlay-backdrop centered"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      onClick={onClose}
    >
      <div
        className="quickjump-modal"
        style={{ width: 'min(520px, 94vw)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="vault-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <MessageSquarePlus size={16} color="var(--accent-media)" />
            <div>
              <h2
                id="feedback-modal-title"
                style={{
                  margin: 0,
                  fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                  fontSize: 15,
                }}
              >
                Share Feedback
              </h2>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                No sign-in needed · Context: {CONTEXT_LABELS[studioContext]}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="rail-arrow"
            onClick={onClose}
            aria-label="Close Feedback"
          >
            <X size={15} />
          </button>
        </div>

        {submittedId ? (
          <div
            style={{
              padding: '32px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <CheckCircle2 size={32} color="var(--status-ok)" />
            <div style={{ fontWeight: 700, fontSize: 16, fontFamily: 'var(--font-display)' }}>
              Thank you for helping shape PromptForge!
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', maxWidth: 380 }}>
              Your feedback was saved directly for the creator. Every note helps make AI prompting easier for everyone.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button
                type="button"
                className="pf-btn-secondary"
                onClick={() => setSubmittedId(null)}
              >
                Send Another Note
              </button>
              <button
                type="button"
                className="pf-btn-primary"
                onClick={onClose}
              >
                Back to Studio
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div className="field-group">
              <span className="field-label">What kind of feedback is this?</span>
              <div className="chip-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    title={cat.hint}
                    className={`toggle-chip ${category === cat.id ? 'active' : ''}`}
                    onClick={() => setCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">
                <span>How clear and useful did PromptForge feel?</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  {rating} / 5
                </span>
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`Rate ${n} out of 5`}
                    onClick={() => setRating(n)}
                    className="pf-icon-btn"
                    style={{
                      padding: '0 10px',
                      borderColor:
                        n <= rating ? 'rgba(245, 166, 35, 0.5)' : 'var(--border-subtle)',
                      background:
                        n <= rating ? 'rgba(245, 166, 35, 0.12)' : 'var(--bg-input)',
                    }}
                  >
                    <Star
                      size={14}
                      color={n <= rating ? '#f5a623' : 'var(--text-muted)'}
                      fill={n <= rating ? '#f5a623' : 'none'}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="feedback-message" className="field-label">
                <span>Your thoughts</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontWeight: 400 }}>
                  {message.length}/2000
                </span>
              </label>
              <textarea
                id="feedback-message"
                className="pf-textarea"
                rows={4}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What felt intuitive, what confused you, or what template / visual style should we add next?"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="feedback-email" className="field-label">
                <span>Email (optional — only if you want a follow-up)</span>
              </label>
              <input
                id="feedback-email"
                type="email"
                className="pf-input"
                maxLength={160}
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="guardrail-item warn"
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
              >
                <AlertCircle size={14} color="var(--status-warn)" style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 2 }}>
              <button type="button" className="pf-btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button
                id="feedback-submit-btn"
                type="submit"
                className="pf-btn-primary"
                disabled={submitting}
              >
                <Send size={13} />
                {submitting ? 'Sending...' : 'Send Feedback'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
