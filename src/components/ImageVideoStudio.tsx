import React from 'react';
import { Camera, Clapperboard, Sparkles, ShieldBan, Check } from 'lucide-react';
import type { MediaState } from '../types/promptforge';
import {
  ASPECT_RATIOS,
  CAMERA_ANGLES,
  COLOR_GRADES,
  LENS_OPTIONS,
  LIGHTING_MOODS,
  MEDIA_RECIPES,
  NEGATIVE_CHIPS,
  VIDEO_AUDIO,
  VIDEO_MOTIONS,
  VIDEO_PACING,
  VISUAL_STYLES,
} from '../data/mediaCatalog';
import { TileRail } from './TileRail';

interface ImageVideoStudioProps {
  state: MediaState;
  onChange: (patch: Partial<MediaState>) => void;
  explainAll: boolean;
}

const MotionDiagram: React.FC<{ motionId: string }> = ({ motionId }) => {
  return (
    <div className="motion-stage">
      <svg className="motion-svg" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.8">
        {/* Subject anchor */}
        <circle cx="60" cy="40" r="8" fill="currentColor" fillOpacity="0.18" />
        <circle cx="60" cy="40" r="2.5" fill="currentColor" />

        {motionId === 'dolly_in' && (
          <>
            <path d="M22 40 H46" strokeDasharray="3 3" />
            <path d="M40 35 L47 40 L40 45" />
            <rect x="10" y="33" width="12" height="14" rx="2" />
            <path d="M98 40 H74" strokeDasharray="3 3" opacity="0.45" />
          </>
        )}
        {motionId === 'orbit' && (
          <>
            <path d="M26 52 A38 22 0 1 1 94 52" strokeDasharray="4 3" />
            <path d="M89 48 L95 53 L98 46" />
            <rect x="20" y="48" width="11" height="9" rx="2" />
          </>
        )}
        {motionId === 'fpv' && (
          <>
            <path d="M12 64 C32 14, 72 68, 108 18" />
            <path d="M100 18 L109 17 L107 26" />
          </>
        )}
        {motionId === 'handheld' && (
          <>
            <path d="M18 42 Q28 32, 38 44 T58 38 T80 44 T102 36" />
            <rect x="10" y="36" width="10" height="11" rx="2" />
          </>
        )}
        {motionId === 'crane' && (
          <>
            <path d="M24 66 Q44 62, 60 16" />
            <path d="M54 21 L60 14 L65 22" />
            <line x1="16" y1="68" x2="40" y2="68" opacity="0.45" />
          </>
        )}
        {motionId === 'static' && (
          <>
            <rect x="26" y="18" width="68" height="44" rx="4" strokeDasharray="4 3" />
            <path d="M26 26 V18 H34 M94 26 V18 H86 M26 54 V62 H34 M94 54 V62 H86" strokeWidth="2.2" />
          </>
        )}
      </svg>
    </div>
  );
};

export const ImageVideoStudio: React.FC<ImageVideoStudioProps> = ({
  state,
  onChange,
  explainAll,
}) => {
  const toggleNegative = (id: string) => {
    const exists = state.negatives.includes(id);
    onChange({
      negatives: exists
        ? state.negatives.filter((n) => n !== id)
        : [...state.negatives, id],
    });
  };

  return (
    <div className="studio-column">
      <div className="studio-banner">
        <div>
          <h1 className="studio-heading">Image & Video Studio</h1>
          <p className="studio-sub">
            Click visual tiles to direct style, framing, lighting, optics, and camera movement without memorizing jargon.
          </p>
        </div>

        <div className="pf-segmented" role="group" aria-label="Media Generation Mode">
          <button
            id="media-mode-photo"
            type="button"
            className={`pf-seg-btn ${state.mode === 'photo' ? 'active' : ''}`}
            onClick={() => onChange({ mode: 'photo' })}
          >
            <Camera size={14} />
            Still Photo
          </button>
          <button
            id="media-mode-video"
            type="button"
            className={`pf-seg-btn ${state.mode === 'video' ? 'active' : ''}`}
            onClick={() => onChange({ mode: 'video' })}
          >
            <Clapperboard size={14} />
            Motion Video
          </button>
        </div>
      </div>

      {/* Curated Starter Recipes */}
      <div className="rail-section">
        <div className="rail-header">
          <div className="rail-title-wrap">
            <h3 className="rail-title">Starter Recipes</h3>
            <span className="rail-subtitle">1-click curated combinations to remix</span>
          </div>
        </div>
        <div className="recipe-strip">
          {MEDIA_RECIPES.map((recipe) => (
            <button
              key={recipe.id}
              id={`media-recipe-${recipe.id}`}
              type="button"
              className="recipe-pill"
              onClick={() => onChange(recipe.patch)}
            >
              <Sparkles size={13} color="var(--accent-media)" />
              <span>{recipe.title}</span>
              <span className="recipe-pill-tag">{recipe.badge}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Subject & Scene Inputs */}
      <div className="input-panel">
        <div className="field-grid-2">
          <div className="field-group">
            <label htmlFor="media-subject" className="field-label">
              <span>What is the main subject?</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Plain English</span>
            </label>
            <textarea
              id="media-subject"
              className="pf-textarea"
              rows={2}
              value={state.subject}
              onChange={(e) => onChange({ subject: e.target.value })}
              placeholder="e.g. A vintage espresso machine steaming on a sunlit walnut counter..."
            />
          </div>

          <div className="field-group">
            <label htmlFor="media-setting" className="field-label">
              <span>Setting & background details</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Optional</span>
            </label>
            <textarea
              id="media-setting"
              className="pf-textarea"
              rows={2}
              value={state.setting}
              onChange={(e) => onChange({ setting: e.target.value })}
              placeholder="e.g. Raindrops on tall loft windows, quiet city skyline in the distance..."
            />
          </div>
        </div>
      </div>

      {/* Visual Scrollable Tile Rails */}
      <TileRail
        id="aspect"
        title="Aspect Ratio & Frame Shape"
        subtitle="Sets the physical canvas shape"
        items={ASPECT_RATIOS}
        selectedId={state.aspectRatio}
        onSelect={(id) => onChange({ aspectRatio: id })}
        explainAll={explainAll}
        tileSize="compact"
        renderVisual={(item) => (
          <div className="ratio-stage">
            <div
              className="ratio-frame"
              style={{ width: item.frameW, height: item.frameH }}
            >
              {item.ratio}
            </div>
          </div>
        )}
      />

      <TileRail
        id="style"
        title="Visual Style & Medium"
        subtitle="Photographic, film, painted, or handcrafted"
        items={VISUAL_STYLES}
        selectedId={state.style}
        onSelect={(id) => onChange({ style: id })}
        explainAll={explainAll}
      />

      <TileRail
        id="angle"
        title="Camera Angle & Framing"
        subtitle="Where the camera stands relative to your subject"
        items={CAMERA_ANGLES}
        selectedId={state.angle}
        onSelect={(id) => onChange({ angle: id })}
        explainAll={explainAll}
      />

      <TileRail
        id="lighting"
        title="Lighting & Atmosphere"
        subtitle="Controls emotion, shadows, and realism"
        items={LIGHTING_MOODS}
        selectedId={state.lighting}
        onSelect={(id) => onChange({ lighting: id })}
        explainAll={explainAll}
      />

      <TileRail
        id="lens"
        title="Lens & Optical Depth"
        subtitle="Focal length, background blur, and lens character"
        items={LENS_OPTIONS}
        selectedId={state.lens}
        onSelect={(id) => onChange({ lens: id })}
        explainAll={explainAll}
      />

      <TileRail
        id="grade"
        title="Color Grade & Tonal Palette"
        subtitle="Compare exact color treatments side by side"
        items={COLOR_GRADES}
        selectedId={state.colorGrade}
        onSelect={(id) => onChange({ colorGrade: id })}
        explainAll={explainAll}
      />

      {/* Video-Specific Rails */}
      {state.mode === 'video' && (
        <>
          <TileRail
            id="video-motion"
            title="Camera Movement (Video)"
            subtitle="How the lens physically moves through the scene"
            items={VIDEO_MOTIONS}
            selectedId={state.videoMotion}
            onSelect={(id) => onChange({ videoMotion: id })}
            explainAll={explainAll}
            renderVisual={(item) => <MotionDiagram motionId={item.id} />}
          />

          <div className="rail-section">
            <div className="rail-header">
              <div className="rail-title-wrap">
                <h3 className="rail-title">Pacing & Motion Physics</h3>
                <span className="rail-subtitle">Time speed and motion continuity</span>
              </div>
            </div>
            <div className="sys-grid">
              {VIDEO_PACING.map((item) => {
                const active = state.videoPacing === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.laymanAnalogy}
                    className={`sys-tile ${active ? 'selected' : ''}`}
                    onClick={() => onChange({ videoPacing: item.id })}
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

          <div className="rail-section">
            <div className="rail-header">
              <div className="rail-title-wrap">
                <h3 className="rail-title">Audio & Soundscape Cues</h3>
                <span className="rail-subtitle">For audio-capable video generators like Veo 3</span>
              </div>
            </div>
            <div className="sys-grid">
              {VIDEO_AUDIO.map((item) => {
                const active = state.videoAudio === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.laymanAnalogy}
                    className={`sys-tile ${active ? 'selected' : ''}`}
                    onClick={() => onChange({ videoAudio: item.id })}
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
        </>
      )}

      {/* Negative Prompt Guardrails */}
      <div className="input-panel">
        <div className="rail-title-wrap">
          <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <ShieldBan size={15} color="var(--accent-sme)" />
            What to Exclude (Negative Guardrails)
          </h3>
          <span className="rail-subtitle">Strips out common AI glitches automatically</span>
        </div>

        <div className="chip-wrap">
          {NEGATIVE_CHIPS.map((chip) => {
            const active = state.negatives.includes(chip.id);
            return (
              <button
                key={chip.id}
                type="button"
                className={`toggle-chip ${active ? 'active' : ''}`}
                onClick={() => toggleNegative(chip.id)}
              >
                {active && <Check size={13} />}
                {chip.label}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          className="pf-input"
          value={state.customNegative}
          onChange={(e) => onChange({ customNegative: e.target.value })}
          placeholder="Optional custom exclusions (e.g. no cars, no modern phones, no snow)..."
        />
      </div>
    </div>
  );
};
