import React from 'react';
import { Check, Link2, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import type { UiState } from '../types/promptforge';
import {
  UI_AESTHETICS,
  UI_DENSITY,
  UI_DEVICES,
  UI_LAYOUTS,
  UI_MOTION,
  UI_PALETTES,
  UI_POLISH_RULES,
  UI_RECIPES,
  UI_TYPOGRAPHY,
} from '../data/uiCatalog';
import { TileRail } from './TileRail';
import { UiMiniPreview } from './UiMiniPreview';

interface UiDesignStudioProps {
  state: UiState;
  onChange: (patch: Partial<UiState>) => void;
  explainAll: boolean;
  fullStackBridge: boolean;
  onToggleBridge: () => void;
  onJumpToEngineering: () => void;
}

export const UiDesignStudio: React.FC<UiDesignStudioProps> = ({
  state,
  onChange,
  explainAll,
  fullStackBridge,
  onToggleBridge,
  onJumpToEngineering,
}) => {
  const togglePolish = (id: string) => {
    const exists = state.polishRules.includes(id);
    onChange({
      polishRules: exists
        ? state.polishRules.filter((p) => p !== id)
        : [...state.polishRules, id],
    });
  };

  return (
    <div className="studio-column">
      <div className="studio-banner">
        <div>
          <h1 className="studio-heading">Software UI Design Studio</h1>
          <p className="studio-sub">
            Visually inspect live miniature interfaces to pick your aesthetic, layout, palette, and typography—no design vocabulary needed.
          </p>
        </div>
      </div>

      {/* Full-Stack Bridge Bar */}
      <div className={`bridge-bar ${fullStackBridge ? 'active' : ''}`}>
        <div className="bridge-info">
          <Link2 size={16} color={fullStackBridge ? 'var(--accent-eng)' : 'var(--text-secondary)'} />
          <div>
            <div className="bridge-title">
              Full-Stack Master Prompt Bridge {fullStackBridge ? '— Linked' : ''}
            </div>
            <div className="bridge-sub">
              {fullStackBridge
                ? 'Your UI Design choices and Engineering Systems architecture are merged into one unified spec.'
                : 'Optionally merge your Engineering Systems stack & security settings right into this UI prompt.'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            id="ui-bridge-toggle"
            type="button"
            className={fullStackBridge ? 'pf-btn-primary' : 'pf-btn-secondary'}
            onClick={onToggleBridge}
          >
            {fullStackBridge ? 'Merged with Engineering' : 'Combine UI + Engineering'}
          </button>
          <button
            type="button"
            className="pf-btn-secondary"
            onClick={onJumpToEngineering}
          >
            Tune Engineering <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Starter Recipes */}
      <div className="rail-section">
        <div className="rail-header">
          <div className="rail-title-wrap">
            <h3 className="rail-title">UI Design Starter Recipes</h3>
            <span className="rail-subtitle">Proven visual design systems ready to remix</span>
          </div>
        </div>
        <div className="recipe-strip">
          {UI_RECIPES.map((recipe) => (
            <button
              key={recipe.id}
              id={`ui-recipe-${recipe.id}`}
              type="button"
              className="recipe-pill"
              onClick={() => onChange(recipe.patch)}
            >
              <Sparkles size={13} color="var(--accent-ui)" />
              <span>{recipe.title}</span>
              <span className="recipe-pill-tag">{recipe.badge}</span>
            </button>
          ))}
        </div>
      </div>

      {/* App Idea & Platform */}
      <div className="input-panel">
        <div className="field-group">
          <label htmlFor="ui-app-idea" className="field-label">
            <span>What app, screen, or website are you designing?</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Describe the experience</span>
          </label>
          <textarea
            id="ui-app-idea"
            className="pf-textarea"
            rows={2}
            value={state.appIdea}
            onChange={(e) => onChange({ appIdea: e.target.value })}
            placeholder="e.g. A personal recipe organizer with photo cards, grocery lists, and cooking timer mode..."
          />
        </div>

        <div className="field-group">
          <span className="field-label">Target Device & Form Factor</span>
          <div className="chip-wrap">
            {UI_DEVICES.map((dev) => {
              const active = state.device === dev.id;
              return (
                <button
                  key={dev.id}
                  type="button"
                  title={dev.desc}
                  className={`toggle-chip ${active ? 'active' : ''}`}
                  onClick={() => onChange({ device: dev.id })}
                >
                  {active && <Check size={13} />}
                  {dev.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Mini-UI Visual Tile Rails */}
      <TileRail
        id="ui-aesthetic"
        title="Visual Aesthetic System"
        subtitle="Live rendered mini-interfaces—click the feel you love"
        items={UI_AESTHETICS}
        selectedId={state.aesthetic}
        onSelect={(id) => onChange({ aesthetic: id })}
        explainAll={explainAll}
        tileSize="wide"
        renderVisual={(item) => <UiMiniPreview kind="aesthetic" item={item} />}
      />

      <TileRail
        id="ui-layout"
        title="Screen Layout Architecture"
        subtitle="How navigation, content, and inspectors sit on screen"
        items={UI_LAYOUTS}
        selectedId={state.layout}
        onSelect={(id) => onChange({ layout: id })}
        explainAll={explainAll}
        renderVisual={(item) => <UiMiniPreview kind="layout" item={item} />}
      />

      <TileRail
        id="ui-palette"
        title="Color & Surface System"
        subtitle="Curated high-contrast canvas, card, and accent tokens"
        items={UI_PALETTES}
        selectedId={state.palette}
        onSelect={(id) => onChange({ palette: id })}
        explainAll={explainAll}
        renderVisual={(item) => <UiMiniPreview kind="palette" item={item} />}
      />

      <TileRail
        id="ui-typo"
        title="Typography Personality"
        subtitle="Sets the voice and clarity of every screen"
        items={UI_TYPOGRAPHY}
        selectedId={state.typography}
        onSelect={(id) => onChange({ typography: id })}
        explainAll={explainAll}
        tileSize="compact"
        renderVisual={(item) => <UiMiniPreview kind="typography" item={item} />}
      />

      <TileRail
        id="ui-density"
        title="Information Density"
        subtitle="Airy calm vs. compact power-user control"
        items={UI_DENSITY}
        selectedId={state.density}
        onSelect={(id) => onChange({ density: id })}
        explainAll={explainAll}
        tileSize="compact"
        renderVisual={(item) => <UiMiniPreview kind="density" item={item} />}
      />

      {/* Interaction Motion */}
      <div className="rail-section">
        <div className="rail-header">
          <div className="rail-title-wrap">
            <h3 className="rail-title">Motion & Tactile Feel</h3>
            <span className="rail-subtitle">How controls react to clicks and transitions</span>
          </div>
        </div>
        <div className="sys-grid">
          {UI_MOTION.map((item) => {
            const active = state.motion === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.laymanAnalogy}
                className={`sys-tile ${active ? 'selected' : ''}`}
                onClick={() => onChange({ motion: item.id })}
              >
                <div className="sys-tile-head">
                  <span className="tile-label">{item.label}</span>
                  {active && <Check size={14} />}
                </div>
                <span className="tile-desc">{item.shortDesc}</span>
                {explainAll && <span className="tile-analogy">{item.laymanAnalogy}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Craft & Accessibility Guardrails */}
      <div className="input-panel">
        <div className="rail-title-wrap">
          <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <ShieldCheck size={15} color="var(--accent-ui)" />
            Quality, Accessibility & Anti-Cliché Guardrails
          </h3>
          <span className="rail-subtitle">Prevents sloppy AI UI habits</span>
        </div>

        <div className="sys-grid">
          {UI_POLISH_RULES.map((rule) => {
            const active = state.polishRules.includes(rule.id);
            return (
              <button
                key={rule.id}
                type="button"
                title={rule.analogy}
                className={`sys-tile ${active ? 'selected' : ''}`}
                onClick={() => togglePolish(rule.id)}
              >
                <div className="sys-tile-head">
                  <span className="tile-label">{rule.label}</span>
                  {active && <Check size={14} />}
                </div>
                <span className="tile-desc">{rule.analogy}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
