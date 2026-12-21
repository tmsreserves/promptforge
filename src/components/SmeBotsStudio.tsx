import React, { useMemo, useState } from 'react';
import { Check, Search, Sliders } from 'lucide-react';
import type { SmeState } from '../types/promptforge';
import { SME_PERSONAS } from '../data/smeCatalog';

interface SmeBotsStudioProps {
  state: SmeState;
  onChange: (patch: Partial<SmeState>) => void;
  explainAll: boolean;
}

export const SmeBotsStudio: React.FC<SmeBotsStudioProps> = ({
  state,
  onChange,
  explainAll,
}) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SME_PERSONAS;
    return SME_PERSONAS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.laymanAnalogy.toLowerCase().includes(q)
    );
  }, [search]);

  const activeSme =
    SME_PERSONAS.find((p) => p.id === state.selectedSmeId) || SME_PERSONAS[0];

  return (
    <div className="studio-column">
      <div className="studio-banner">
        <div>
          <h1 className="studio-heading">SME Bot Persona Library</h1>
          <p className="studio-sub">
            Turn ChatGPT, Claude Projects, or Gemini Gems into vetted Subject Matter Experts tuned to your style and jargon comfort.
          </p>
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search
          size={15}
          color="var(--text-muted)"
          style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          id="sme-search"
          type="text"
          className="pf-input"
          style={{ paddingLeft: 36 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search expert bots (e.g. designer, security, CFO, contract, film, tutor, fitness)..."
        />
      </div>

      {/* Persona Gallery */}
      <div className="catalog-cards-grid">
        {filtered.map((sme) => {
          const active = sme.id === activeSme.id;
          return (
            <button
              key={sme.id}
              id={`sme-card-${sme.id}`}
              type="button"
              title={sme.laymanAnalogy}
              className={`catalog-card ${active ? 'selected' : ''}`}
              onClick={() => onChange({ selectedSmeId: sme.id })}
            >
              <div className="sys-tile-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span className="sme-avatar" style={{ background: sme.accentHue }}>
                    {sme.avatarCode}
                  </span>
                  <span className="sys-tile-tag">{sme.domain}</span>
                </div>
                {active && <Check size={14} color="var(--accent-sme)" />}
              </div>
              <span className="tile-label" style={{ fontSize: 13.5, marginTop: 2 }}>
                {sme.name}
              </span>
              <span className="tile-desc">{sme.tagline}</span>
              {explainAll && <span className="tile-analogy">{sme.laymanAnalogy}</span>}
            </button>
          );
        })}
      </div>

      {/* Interactive Persona Tuner */}
      <div className="input-panel" style={{ gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="sme-avatar" style={{ background: activeSme.accentHue }}>
            {activeSme.avatarCode}
          </span>
          <div>
            <h2 className="rail-title" style={{ fontSize: 16, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Sliders size={14} color="var(--accent-sme)" />
              Tune Your {activeSme.name}
            </h2>
            <p className="studio-sub">{activeSme.laymanAnalogy}</p>
          </div>
        </div>

        {/* Communication Style */}
        <div className="field-group">
          <span className="field-label">Communication Style</span>
          <div className="chip-wrap">
            {(
              [
                ['direct', 'Direct & Candid', 'Straight to the point, zero fluff'],
                ['warm', 'Warm Mentor', 'Encouraging, patient, high standards'],
                ['socratic', 'Socratic Coach', 'Asks guiding questions so you truly learn'],
                ['executive', 'Executive Brief', 'Short scannable bullets & bottom lines'],
              ] as const
            ).map(([id, label, desc]) => (
              <button
                key={id}
                type="button"
                title={desc}
                className={`toggle-chip ${state.tone === id ? 'active' : ''}`}
                onClick={() => onChange({ tone: id })}
              >
                {state.tone === id && <Check size={13} />}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Pushback Calibration */}
        <div className="field-group">
          <span className="field-label">Intellectual Pushback (Anti-Yes-Man Dial)</span>
          <div className="chip-wrap">
            {(
              [
                ['supportive', 'Supportive Collaborator', 'Builds on your idea, gentle warnings'],
                ['balanced', 'Trusted Advisor', 'Challenges weak assumptions constructively'],
                ['redteam', 'Ruthless Red-Teamer', 'Actively stress-tests every premise'],
              ] as const
            ).map(([id, label, desc]) => (
              <button
                key={id}
                type="button"
                title={desc}
                className={`toggle-chip ${state.pushback === id ? 'active' : ''}`}
                onClick={() => onChange({ pushback: id })}
              >
                {state.pushback === id && <Check size={13} />}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Jargon Comfort */}
        <div className="field-group">
          <span className="field-label">Vocabulary & Jargon Level</span>
          <div className="chip-wrap">
            {(
              [
                ['layman', 'Zero-Jargon Plain English', 'Everyday analogies, zero intimidating terms'],
                ['guided', 'Guided Bridge', 'Uses pro terms with 1-line plain explanations'],
                ['native', 'Domain Native', 'Full expert shorthand, skips introductory basics'],
              ] as const
            ).map(([id, label, desc]) => (
              <button
                key={id}
                type="button"
                title={desc}
                className={`toggle-chip ${state.jargon === id ? 'active' : ''}`}
                onClick={() => onChange({ jargon: id })}
              >
                {state.jargon === id && <Check size={13} />}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Personal Context */}
        <div className="field-group">
          <label htmlFor="sme-context" className="field-label">
            <span>Persistent Personal Context (baked into every chat)</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Optional</span>
          </label>
          <textarea
            id="sme-context"
            className="pf-textarea"
            rows={2}
            value={state.userContext}
            onChange={(e) => onChange({ userContext: e.target.value })}
            placeholder="e.g. I run a 2-person specialty coffee shop in Austin and have zero accounting background..."
          />
        </div>

        <label className="default-workbench-check" style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
          <input
            type="checkbox"
            checked={state.includeStarterProtocol}
            onChange={(e) => onChange({ includeStarterProtocol: e.target.checked })}
          />
          <span>
            Include <strong>First-Turn Intake Protocol</strong> (bot asks 1–2 smart clarifying questions before lecturing)
          </span>
        </label>
      </div>
    </div>
  );
};
