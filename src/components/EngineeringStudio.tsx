import React from 'react';
import {
  ArrowLeft,
  Check,
  Code2,
  Database,
  Layers,
  Link2,
  Shield,
  Sparkles,
  TestTube2,
  Wrench,
} from 'lucide-react';
import type { BaseTile, EngineeringState } from '../types/promptforge';
import {
  ENG_ARCHITECTURES,
  ENG_DATABASES,
  ENG_RULES,
  ENG_SECURITY,
  ENG_STACKS,
  ENG_TESTING,
  ENGINEERING_RECIPES,
} from '../data/engineeringCatalog';

interface EngineeringStudioProps {
  state: EngineeringState;
  onChange: (patch: Partial<EngineeringState>) => void;
  explainAll: boolean;
  fullStackBridge: boolean;
  onToggleBridge: () => void;
  onJumpToUi: () => void;
}

export const EngineeringStudio: React.FC<EngineeringStudioProps> = ({
  state,
  onChange,
  explainAll,
  fullStackBridge,
  onToggleBridge,
  onJumpToUi,
}) => {
  const toggleMulti = (field: 'security' | 'testing' | 'rules', id: string) => {
    const current = state[field];
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    onChange({ [field]: next });
  };

  const renderSingleGrid = (
    title: string,
    subtitle: string,
    icon: React.ReactNode,
    items: BaseTile[],
    selectedId: string,
    onSelect: (id: string) => void
  ) => (
    <section className="rail-section">
      <div className="rail-header">
        <div className="rail-title-wrap">
          <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            {icon}
            {title}
          </h3>
          <span className="rail-subtitle">{subtitle}</span>
        </div>
      </div>
      <div className="sys-grid">
        {items.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              id={`eng-${title.toLowerCase().replace(/\W+/g, '-')}-${item.id}`}
              type="button"
              title={item.laymanAnalogy}
              className={`sys-tile ${active ? 'selected' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <div className="sys-tile-head">
                <span className="tile-label">{item.label}</span>
                {active ? (
                  <Check size={14} color="var(--accent-eng)" />
                ) : item.badge ? (
                  <span className="sys-tile-tag">{item.badge}</span>
                ) : null}
              </div>
              <span className="tile-desc">{item.shortDesc}</span>
              {explainAll && <span className="tile-analogy">{item.laymanAnalogy}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );

  const renderMultiGrid = (
    title: string,
    subtitle: string,
    icon: React.ReactNode,
    items: BaseTile[],
    selectedIds: string[],
    field: 'security' | 'testing' | 'rules'
  ) => (
    <section className="rail-section">
      <div className="rail-header">
        <div className="rail-title-wrap">
          <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            {icon}
            {title}
          </h3>
          <span className="rail-subtitle">{subtitle}</span>
        </div>
      </div>
      <div className="sys-grid">
        {items.map((item) => {
          const active = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              title={item.laymanAnalogy}
              className={`sys-tile ${active ? 'selected' : ''}`}
              onClick={() => toggleMulti(field, item.id)}
            >
              <div className="sys-tile-head">
                <span className="tile-label">{item.label}</span>
                {active && <Check size={14} color="var(--accent-eng)" />}
              </div>
              <span className="tile-desc">{item.shortDesc}</span>
              {explainAll && <span className="tile-analogy">{item.laymanAnalogy}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="studio-column">
      <div className="studio-banner">
        <div>
          <h1 className="studio-heading">Engineering & Systems Studio</h1>
          <p className="studio-sub">
            Pick-and-play tech stack, system architecture, security, and discipline rules—with built-in conflict guardrails.
          </p>
        </div>

        <div className="pf-segmented" role="group" aria-label="Collaboration Mode">
          <button
            id="eng-mode-vibe"
            type="button"
            className={`pf-seg-btn ${state.experienceMode === 'vibe' ? 'active' : ''}`}
            onClick={() => onChange({ experienceMode: 'vibe' })}
          >
            Plain-English Builder
          </button>
          <button
            id="eng-mode-lead"
            type="button"
            className={`pf-seg-btn ${state.experienceMode === 'lead' ? 'active' : ''}`}
            onClick={() => onChange({ experienceMode: 'lead' })}
          >
            Staff Engineer Mode
          </button>
        </div>
      </div>

      {/* Full-Stack Bridge Bar */}
      <div className={`bridge-bar ${fullStackBridge ? 'active' : ''}`}>
        <div className="bridge-info">
          <Link2 size={16} color={fullStackBridge ? 'var(--accent-eng)' : 'var(--text-secondary)'} />
          <div>
            <div className="bridge-title">
              Full-Stack Master Prompt Bridge {fullStackBridge ? '— Active' : ''}
            </div>
            <div className="bridge-sub">
              {fullStackBridge
                ? 'Pulling your visual UI Design Studio tokens & layout directly into this engineering blueprint.'
                : 'Merge your Software UI Design selections into one complete Frontend + Backend PRD.'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="pf-btn-secondary"
            onClick={onJumpToUi}
          >
            <ArrowLeft size={13} /> Tune UI Design
          </button>
          <button
            id="eng-bridge-toggle"
            type="button"
            className={fullStackBridge ? 'pf-btn-primary' : 'pf-btn-secondary'}
            onClick={onToggleBridge}
          >
            {fullStackBridge ? 'Linked with UI Studio' : 'Include UI Design Spec'}
          </button>
        </div>
      </div>

      {/* Curated Starter Recipes */}
      <div className="rail-section">
        <div className="rail-header">
          <div className="rail-title-wrap">
            <h3 className="rail-title">Architecture Starter Recipes</h3>
            <span className="rail-subtitle">Battle-tested blueprints for common builds</span>
          </div>
        </div>
        <div className="recipe-strip">
          {ENGINEERING_RECIPES.map((recipe) => (
            <button
              key={recipe.id}
              id={`eng-recipe-${recipe.id}`}
              type="button"
              className="recipe-pill"
              onClick={() => onChange(recipe.patch)}
            >
              <Sparkles size={13} color="var(--accent-eng)" />
              <span>{recipe.title}</span>
              <span className="recipe-pill-tag">{recipe.badge}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Project Goal & Features */}
      <div className="input-panel">
        <div className="field-grid-2">
          <div className="field-group">
            <label htmlFor="eng-goal" className="field-label">
              <span>What software are you building?</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Big-picture goal</span>
            </label>
            <textarea
              id="eng-goal"
              className="pf-textarea"
              rows={2}
              value={state.projectGoal}
              onChange={(e) => onChange({ projectGoal: e.target.value })}
              placeholder="e.g. An invoicing and client-tracking web app for solo designers..."
            />
          </div>
          <div className="field-group">
            <label htmlFor="eng-features" className="field-label">
              <span>Key user capabilities / features</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Comma or line separated</span>
            </label>
            <textarea
              id="eng-features"
              className="pf-textarea"
              rows={2}
              value={state.coreFeatures}
              onChange={(e) => onChange({ coreFeatures: e.target.value })}
              placeholder="e.g. Create PDF invoices, track paid/unpaid status, export CSV for taxes..."
            />
          </div>
        </div>
      </div>

      {renderSingleGrid(
        'Language & Framework Stack',
        'Choose your primary coding ecosystem',
        <Code2 size={15} color="var(--accent-eng)" />,
        ENG_STACKS,
        state.stack,
        (id) => onChange({ stack: id })
      )}

      {renderSingleGrid(
        'System Architecture',
        'How the pieces of your software are organized',
        <Layers size={15} color="var(--accent-eng)" />,
        ENG_ARCHITECTURES,
        state.architecture,
        (id) => onChange({ architecture: id })
      )}

      {renderSingleGrid(
        'Database & Persistence',
        'Where and how user data lives safely',
        <Database size={15} color="var(--accent-eng)" />,
        ENG_DATABASES,
        state.database,
        (id) => onChange({ database: id })
      )}

      {renderMultiGrid(
        'Security & Privacy Posture',
        'Toggle every protection layer you want enforced',
        <Shield size={15} color="var(--accent-eng)" />,
        ENG_SECURITY,
        state.security,
        'security'
      )}

      {renderMultiGrid(
        'Testing & Verification Standards',
        'How the AI proves the code actually works',
        <TestTube2 size={15} color="var(--accent-eng)" />,
        ENG_TESTING,
        state.testing,
        'testing'
      )}

      {renderMultiGrid(
        'Engineering Discipline Rules',
        'Prevents sloppy AI shortcuts and half-finished stubs',
        <Wrench size={15} color="var(--accent-eng)" />,
        ENG_RULES,
        state.rules,
        'rules'
      )}
    </div>
  );
};
