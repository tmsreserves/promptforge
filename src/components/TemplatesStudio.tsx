import React, { useMemo, useState } from 'react';
import { Check, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { TemplatesState } from '../types/promptforge';
import {
  PROMPT_TEMPLATES,
  TEMPLATE_AUDIENCES,
  TEMPLATE_FORMATS,
  TEMPLATE_TONES,
} from '../data/templatesCatalog';

interface TemplatesStudioProps {
  state: TemplatesState;
  onChange: (patch: Partial<TemplatesState>) => void;
  explainAll: boolean;
}

const CATEGORIES = ['All', 'Writing', 'Strategy', 'Learning', 'Career & Life', 'Research'] as const;

export const TemplatesStudio: React.FC<TemplatesStudioProps> = ({
  state,
  onChange,
  explainAll,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROMPT_TEMPLATES.filter((t) => {
      const catOk = category === 'All' || t.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.laymanAnalogy.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const activeTemplate =
    PROMPT_TEMPLATES.find((t) => t.id === state.selectedTemplateId) || PROMPT_TEMPLATES[0];

  const selectTemplate = (templateId: string) => {
    const tpl = PROMPT_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    // Pre-populate gentle first example only if switching cleanly and field is blank
    const defaults: Record<string, string> = {};
    tpl.fields.forEach((f) => {
      defaults[f.key] = state.selectedTemplateId === templateId ? state.fieldValues[f.key] || '' : '';
    });
    onChange({ selectedTemplateId: templateId, fieldValues: defaults });
  };

  const setField = (key: string, val: string) => {
    onChange({
      fieldValues: {
        ...state.fieldValues,
        [key]: val,
      },
    });
  };

  return (
    <div className="studio-column">
      <div className="studio-banner">
        <div>
          <h1 className="studio-heading">Structured Prompt Template Library</h1>
          <p className="studio-sub">
            High-leverage mental models for writing, decisions, negotiation, learning, and research—just fill in the blanks.
          </p>
        </div>
      </div>

      {/* Search + Category Filter */}
      <div className="input-panel" style={{ gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={15}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            id="template-search"
            type="text"
            className="pf-input"
            style={{ paddingLeft: 34 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search frameworks (e.g. negotiate, contract, resume, Feynman, trip, pre-mortem)..."
          />
        </div>
        <div className="gallery-chips">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`toggle-chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Template Gallery */}
      <div className="catalog-cards-grid">
        {filtered.map((tpl) => {
          const active = tpl.id === activeTemplate.id;
          return (
            <button
              key={tpl.id}
              id={`tpl-card-${tpl.id}`}
              type="button"
              title={tpl.laymanAnalogy}
              className={`catalog-card ${active ? 'selected' : ''}`}
              onClick={() => selectTemplate(tpl.id)}
            >
              <div className="sys-tile-head">
                <span className="sys-tile-tag">{tpl.category}</span>
                {active && <Check size={14} color="var(--accent-tpl)" />}
              </div>
              <span className="tile-label" style={{ fontSize: 13.5 }}>
                {tpl.title}
              </span>
              <span className="tile-desc">{tpl.subtitle}</span>
              {explainAll && <span className="tile-analogy">{tpl.laymanAnalogy}</span>}
            </button>
          );
        })}
      </div>

      {/* Active Template Mad-Libs Guided Form */}
      <div className="input-panel" style={{ gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="rail-title" style={{ fontSize: 16, marginBottom: 3 }}>
              {activeTemplate.title}
            </h2>
            <p className="studio-sub">{activeTemplate.laymanAnalogy}</p>
          </div>
          <button
            type="button"
            className="pf-btn-secondary"
            onClick={() => {
              const filled: Record<string, string> = {};
              activeTemplate.fields.forEach((f) => {
                filled[f.key] = f.examples[0] || '';
              });
              onChange({ fieldValues: filled });
            }}
          >
            <Sparkles size={13} color="var(--accent-tpl)" /> Fill with Sample
          </button>
        </div>

        {activeTemplate.fields.map((field) => (
          <div className="field-group" key={field.key}>
            <label htmlFor={`tpl-field-${field.key}`} className="field-label">
              <span>{field.label}</span>
            </label>
            {field.multiline ? (
              <textarea
                id={`tpl-field-${field.key}`}
                className="pf-textarea"
                rows={3}
                value={state.fieldValues[field.key] || ''}
                onChange={(e) => setField(field.key, e.target.value)}
                placeholder={field.placeholder}
              />
            ) : (
              <input
                id={`tpl-field-${field.key}`}
                type="text"
                className="pf-input"
                value={state.fieldValues[field.key] || ''}
                onChange={(e) => setField(field.key, e.target.value)}
                placeholder={field.placeholder}
              />
            )}
            {field.examples.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                {field.examples.map((ex, i) => (
                  <button
                    key={i}
                    type="button"
                    className="example-chip"
                    style={{ fontSize: 11, padding: '3px 9px' }}
                    onClick={() => setField(field.key, ex)}
                  >
                    Try: {ex.length > 52 ? `${ex.slice(0, 52)}...` : ex}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Universal Output Modifiers */}
      <div className="input-panel" style={{ gap: 14 }}>
        <div className="rail-title-wrap">
          <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <SlidersHorizontal size={15} color="var(--accent-tpl)" />
            Voice, Audience & Output Modifiers
          </h3>
        </div>

        <div className="field-grid-2">
          <div className="field-group">
            <label htmlFor="tpl-tone" className="field-label">Voice & Tone</label>
            <select
              id="tpl-tone"
              className="pf-select"
              value={state.tone}
              onChange={(e) => onChange({ tone: e.target.value })}
            >
              {TEMPLATE_TONES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label} — {t.desc}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="tpl-audience" className="field-label">Audience Level</label>
            <select
              id="tpl-audience"
              className="pf-select"
              value={state.audience}
              onChange={(e) => onChange({ audience: e.target.value })}
            >
              {TEMPLATE_AUDIENCES.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label} — {a.desc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">Output Format</span>
          <div className="chip-wrap">
            {TEMPLATE_FORMATS.map((f) => {
              const active = state.outputFormat === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`toggle-chip ${active ? 'active' : ''}`}
                  onClick={() => onChange({ outputFormat: f.id })}
                >
                  {active && <Check size={13} />}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="default-workbench-check" style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
          <input
            type="checkbox"
            checked={state.antiFluff}
            onChange={(e) => onChange({ antiFluff: e.target.checked })}
          />
          <span>
            Enable <strong>Anti-Fluff Guardrails</strong> (strips robotic greetings, buzzwords, and invented stats)
          </span>
        </label>
      </div>
    </div>
  );
};
