import React, { useState } from 'react';
import {
  Camera,
  Check,
  Clapperboard,
  CloudFog,
  Film,
  Layers,
  ShieldBan,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { MediaState } from '../types/promptforge';
import {
  ASPECT_RATIOS,
  ATMOSPHERES,
  CAMERA_ANGLES,
  COLOR_GRADES,
  COMPOSITIONS,
  LENS_OPTIONS,
  LIGHTING_MOODS,
  MEDIA_RECIPES,
  NEGATIVE_CHIPS,
  SURFACE_TEXTURES,
  VIDEO_AUDIO,
  VIDEO_DURATIONS,
  VIDEO_INTENSITIES,
  VIDEO_MOTIONS,
  VIDEO_PACING,
  VISUAL_STYLES,
  VISUAL_THEMES,
} from '../data/mediaCatalog';
import { TileRail } from './TileRail';

interface ImageVideoStudioProps {
  state: MediaState;
  onChange: (patch: Partial<MediaState>) => void;
  explainAll: boolean;
}

type MediaSectionGroup =
  | 'all'
  | 'style_theme'
  | 'camera_framing'
  | 'light_weather'
  | 'color_finish'
  | 'video_motion'
  | 'guardrails';

const CompositionDiagram: React.FC<{ compId: string }> = ({ compId }) => (
  <div className="motion-stage">
    <svg className="motion-svg" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="8" y="8" width="104" height="64" rx="4" opacity="0.35" />

      {compId === 'rule_thirds' && (
        <>
          <line x1="42.6" y1="8" x2="42.6" y2="72" strokeDasharray="3 3" opacity="0.55" />
          <line x1="77.3" y1="8" x2="77.3" y2="72" strokeDasharray="3 3" opacity="0.55" />
          <line x1="8" y1="29.3" x2="112" y2="29.3" strokeDasharray="3 3" opacity="0.55" />
          <line x1="8" y1="50.6" x2="112" y2="50.6" strokeDasharray="3 3" opacity="0.55" />
          <circle cx="77.3" cy="29.3" r="6" fill="currentColor" fillOpacity="0.28" strokeWidth="2" />
          <circle cx="77.3" cy="29.3" r="2.2" fill="currentColor" />
        </>
      )}

      {compId === 'center_sym' && (
        <>
          <line x1="60" y1="8" x2="60" y2="72" strokeDasharray="3 3" opacity="0.55" />
          <line x1="8" y1="40" x2="112" y2="40" strokeDasharray="3 3" opacity="0.35" />
          <rect x="26" y="20" width="68" height="40" rx="3" opacity="0.55" />
          <circle cx="60" cy="40" r="8" fill="currentColor" fillOpacity="0.25" strokeWidth="2" />
        </>
      )}

      {compId === 'leading_lines' && (
        <>
          <line x1="10" y1="70" x2="60" y2="34" />
          <line x1="110" y1="70" x2="60" y2="34" />
          <line x1="10" y1="12" x2="60" y2="34" opacity="0.5" />
          <line x1="110" y1="12" x2="60" y2="34" opacity="0.5" />
          <circle cx="60" cy="34" r="5.5" fill="currentColor" fillOpacity="0.32" strokeWidth="2" />
        </>
      )}

      {compId === 'frame_in_frame' && (
        <>
          <rect x="24" y="16" width="72" height="48" rx="3" strokeWidth="2" />
          <rect x="38" y="24" width="44" height="32" rx="2" strokeDasharray="3 2" opacity="0.7" />
          <circle cx="60" cy="40" r="6" fill="currentColor" fillOpacity="0.3" />
        </>
      )}

      {compId === 'golden_spiral' && (
        <>
          <path d="M12 68 C12 20, 56 12, 86 18 C106 22, 108 54, 86 60 C70 64, 62 50, 68 40 C72 34, 80 36, 80 42" strokeWidth="2" />
          <circle cx="78" cy="42" r="4" fill="currentColor" />
        </>
      )}

      {compId === 'negative_space' && (
        <>
          <circle cx="88" cy="52" r="7" fill="currentColor" fillOpacity="0.32" strokeWidth="2" />
          <line x1="18" y1="24" x2="54" y2="24" opacity="0.25" strokeDasharray="2 4" />
          <line x1="18" y1="34" x2="42" y2="34" opacity="0.2" strokeDasharray="2 4" />
        </>
      )}
    </svg>
  </div>
);

const MotionDiagram: React.FC<{ motionId: string }> = ({ motionId }) => {
  return (
    <div className="motion-stage">
      <svg className="motion-svg" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.8">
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
        {motionId === 'pull_back' && (
          <>
            <path d="M46 40 H20" strokeDasharray="3 3" />
            <path d="M26 35 L19 40 L26 45" />
            <rect x="96" y="33" width="12" height="14" rx="2" opacity="0.5" />
            <path d="M74 40 H94" strokeDasharray="3 3" />
            <path d="M88 35 L95 40 L88 45" />
          </>
        )}
        {motionId === 'orbit' && (
          <>
            <path d="M26 52 A38 22 0 1 1 94 52" strokeDasharray="4 3" />
            <path d="M89 48 L95 53 L98 46" />
            <rect x="20" y="48" width="11" height="9" rx="2" />
          </>
        )}
        {motionId === 'tracking' && (
          <>
            <path d="M22 60 H98" />
            <path d="M91 55 L99 60 L91 65" />
            <rect x="24" y="54" width="12" height="12" rx="2" fill="currentColor" fillOpacity="0.15" />
            <path d="M60 40 H86" strokeDasharray="3 3" opacity="0.6" />
          </>
        )}
        {motionId === 'fpv' && (
          <>
            <path d="M12 64 C32 14, 72 68, 108 18" />
            <path d="M100 18 L109 17 L107 26" />
          </>
        )}
        {motionId === 'dolly_zoom' && (
          <>
            <rect x="34" y="20" width="52" height="40" rx="3" strokeDasharray="3 2" opacity="0.5" />
            <rect x="18" y="10" width="84" height="60" rx="4" opacity="0.85" />
            <path d="M34 20 L18 10 M86 20 L102 10 M34 60 L18 70 M86 60 L102 70" strokeWidth="1.4" />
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
        {motionId === 'whip_pan' && (
          <>
            <path d="M14 40 H106" strokeWidth="2.4" />
            <path d="M97 33 L107 40 L97 47" strokeWidth="2.2" />
            <line x1="20" y1="30" x2="54" y2="30" opacity="0.45" />
            <line x1="28" y1="50" x2="66" y2="50" opacity="0.45" />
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
  const [activeGroup, setActiveGroup] = useState<MediaSectionGroup>('all');

  const toggleNegative = (id: string) => {
    const exists = state.negatives.includes(id);
    onChange({
      negatives: exists
        ? state.negatives.filter((n) => n !== id)
        : [...state.negatives, id],
    });
  };

  const handleRemixLook = () => {
    const pick = <T extends { id: string }>(arr: T[]) =>
      arr[Math.floor(Math.random() * arr.length)].id;
    onChange({
      style: pick(VISUAL_STYLES),
      theme: pick(VISUAL_THEMES),
      angle: pick(CAMERA_ANGLES),
      composition: pick(COMPOSITIONS),
      lighting: pick(LIGHTING_MOODS),
      atmosphere: pick(ATMOSPHERES),
      lens: pick(LENS_OPTIONS),
      colorGrade: pick(COLOR_GRADES),
      texture: pick(SURFACE_TEXTURES),
      ...(state.mode === 'video'
        ? {
            videoMotion: pick(VIDEO_MOTIONS),
            videoPacing: pick(VIDEO_PACING),
          }
        : {}),
    });
  };

  const show = (group: Exclude<MediaSectionGroup, 'all'>) =>
    activeGroup === 'all' || activeGroup === group;

  const filterPills: { id: MediaSectionGroup; label: string }[] = [
    { id: 'all', label: 'All Controls' },
    { id: 'style_theme', label: 'Style & World Theme' },
    { id: 'camera_framing', label: 'Camera & Composition' },
    { id: 'light_weather', label: 'Lighting & Weather' },
    { id: 'color_finish', label: 'Lens, Color & Texture' },
    ...(state.mode === 'video' ? [{ id: 'video_motion' as const, label: 'Video Motion & Audio' }] : []),
    { id: 'guardrails', label: 'Guardrails' },
  ];

  return (
    <div className="studio-column">
      <div className="studio-banner">
        <div>
          <h1 className="studio-heading">Image & Video Studio</h1>
          <p className="studio-sub">
            Click visual tiles to direct style, world theme, composition, lighting, weather, optics, and camera motion—zero jargon required.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            id="media-remix-btn"
            type="button"
            className="pf-btn-secondary"
            onClick={handleRemixLook}
            title="Randomize visual style, theme, lighting, lens, and grade while keeping your subject"
          >
            <Shuffle size={13} color="var(--accent-media)" />
            Remix Look
          </button>

          <div className="pf-segmented" role="group" aria-label="Media Generation Mode">
            <button
              id="media-mode-photo"
              type="button"
              className={`pf-seg-btn ${state.mode === 'photo' ? 'active' : ''}`}
              onClick={() => {
                onChange({ mode: 'photo' });
                if (activeGroup === 'video_motion') setActiveGroup('all');
              }}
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
      </div>

      {/* Curated Starter Recipes */}
      <div className="rail-section">
        <div className="rail-header">
          <div className="rail-title-wrap">
            <h3 className="rail-title">Starter Recipes</h3>
            <span className="rail-subtitle">10 curated visual presets ready to remix</span>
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

      {/* Section Filter Strip */}
      <div className="recipe-strip" role="tablist" aria-label="Filter Studio Controls">
        {filterPills.map((pill) => (
          <button
            key={pill.id}
            id={`media-group-${pill.id}`}
            type="button"
            role="tab"
            aria-selected={activeGroup === pill.id}
            className={`toggle-chip ${activeGroup === pill.id ? 'active' : ''}`}
            style={{ flexShrink: 0 }}
            onClick={() => setActiveGroup(pill.id)}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* STYLE & WORLD THEME */}
      {show('style_theme') && (
        <>
          <TileRail
            id="aspect"
            title="Aspect Ratio & Frame Shape"
            subtitle="8 frame formats from cinema to mobile reels"
            items={ASPECT_RATIOS}
            selectedId={state.aspectRatio}
            onSelect={(id) => onChange({ aspectRatio: id })}
            explainAll={explainAll}
            tileSize="compact"
            renderVisual={(item) => (
              <div className="ratio-stage">
                <div className="ratio-frame" style={{ width: item.frameW, height: item.frameH }}>
                  {item.ratio}
                </div>
              </div>
            )}
          />

          <TileRail
            id="style"
            title="Visual Style & Medium"
            subtitle="16 photographic, film, 3D, painted, ink, and print mediums"
            items={VISUAL_STYLES}
            selectedId={state.style}
            onSelect={(id) => onChange({ style: id })}
            explainAll={explainAll}
          />

          <TileRail
            id="theme"
            title="Visual Theme & World Aesthetic"
            subtitle="Sets genre design language (Solarpunk, Dark Fantasy, Art Deco, Japandi & more)"
            items={VISUAL_THEMES}
            selectedId={state.theme}
            onSelect={(id) => onChange({ theme: id })}
            explainAll={explainAll}
            renderVisual={(item) =>
              item.image ? (
                <img src={item.image} alt={item.label} loading="lazy" />
              ) : (
                <div className="ratio-stage">
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 99,
                      border: '1.5px dashed rgba(244,245,247,0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 10,
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    PURE
                  </div>
                </div>
              )
            }
          />
        </>
      )}

      {/* CAMERA & COMPOSITION */}
      {show('camera_framing') && (
        <>
          <TileRail
            id="angle"
            title="Camera Angle & Framing"
            subtitle="10 director perspectives from worm's-eye to aerial drone"
            items={CAMERA_ANGLES}
            selectedId={state.angle}
            onSelect={(id) => onChange({ angle: id })}
            explainAll={explainAll}
          />

          <TileRail
            id="composition"
            title="Composition & Visual Balance"
            subtitle="How shapes and lines pull the viewer's eye"
            items={COMPOSITIONS}
            selectedId={state.composition}
            onSelect={(id) => onChange({ composition: id })}
            explainAll={explainAll}
            tileSize="compact"
            renderVisual={(item) => <CompositionDiagram compId={item.id} />}
          />
        </>
      )}

      {/* LIGHTING & WEATHER */}
      {show('light_weather') && (
        <>
          <TileRail
            id="lighting"
            title="Lighting & Mood"
            subtitle="10 studio, natural, nocturnal, and dramatic light setups"
            items={LIGHTING_MOODS}
            selectedId={state.lighting}
            onSelect={(id) => onChange({ lighting: id })}
            explainAll={explainAll}
          />

          <div className="rail-section">
            <div className="rail-header">
              <div className="rail-title-wrap">
                <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <CloudFog size={15} color="var(--accent-media)" />
                  Atmosphere & Weather
                </h3>
                <span className="rail-subtitle">Air density, rain, fog, snow, and floating particles</span>
              </div>
            </div>
            <div className="sys-grid">
              {ATMOSPHERES.map((item) => {
                const active = state.atmosphere === item.id;
                return (
                  <button
                    key={item.id}
                    id={`media-atm-${item.id}`}
                    type="button"
                    title={item.laymanAnalogy}
                    className={`sys-tile ${active ? 'selected' : ''}`}
                    onClick={() => onChange({ atmosphere: item.id })}
                  >
                    <div className="sys-tile-head">
                      <span className="tile-label">{item.label}</span>
                      {active && <Check size={14} color="var(--accent-media)" />}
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

      {/* LENS, COLOR & TEXTURE */}
      {show('color_finish') && (
        <>
          <TileRail
            id="lens"
            title="Lens & Optical Depth"
            subtitle="8 optical treatments including 35mm street, fisheye & double exposure"
            items={LENS_OPTIONS}
            selectedId={state.lens}
            onSelect={(id) => onChange({ lens: id })}
            explainAll={explainAll}
          />

          <TileRail
            id="grade"
            title="Color Grade & Film Stock"
            subtitle="9 side-by-side color grades including Wong Kar-Wai Emerald & Aerochrome Infrared"
            items={COLOR_GRADES}
            selectedId={state.colorGrade}
            onSelect={(id) => onChange({ colorGrade: id })}
            explainAll={explainAll}
          />

          <div className="rail-section">
            <div className="rail-header">
              <div className="rail-title-wrap">
                <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Layers size={15} color="var(--accent-media)" />
                  Surface Texture & Optical Finish
                </h3>
                <span className="rail-subtitle">Controls fine grain, Pro-Mist bloom, paper tooth, or wet shine</span>
              </div>
            </div>
            <div className="sys-grid">
              {SURFACE_TEXTURES.map((item) => {
                const active = state.texture === item.id;
                return (
                  <button
                    key={item.id}
                    id={`media-tex-${item.id}`}
                    type="button"
                    title={item.laymanAnalogy}
                    className={`sys-tile ${active ? 'selected' : ''}`}
                    onClick={() => onChange({ texture: item.id })}
                  >
                    <div className="sys-tile-head">
                      <span className="tile-label">{item.label}</span>
                      {active && <Check size={14} color="var(--accent-media)" />}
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

      {/* VIDEO-SPECIFIC CONTROLS */}
      {state.mode === 'video' && show('video_motion') && (
        <>
          <TileRail
            id="video-motion"
            title="Camera Movement (Video)"
            subtitle="10 director camera paths including Dolly-Zoom, Pull-Back, Side-Track & Whip-Pan"
            items={VIDEO_MOTIONS}
            selectedId={state.videoMotion}
            onSelect={(id) => onChange({ videoMotion: id })}
            explainAll={explainAll}
            renderVisual={(item) => <MotionDiagram motionId={item.id} />}
          />

          <div className="rail-section">
            <div className="rail-header">
              <div className="rail-title-wrap">
                <h3 className="rail-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Film size={15} color="var(--accent-media)" />
                  Pacing & Motion Physics
                </h3>
                <span className="rail-subtitle">Frame cadence, slow-mo, bullet-time, and seamless loops</span>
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
                      {active && <Check size={14} color="var(--accent-media)" />}
                    </div>
                    <span className="tile-desc">{item.shortDesc}</span>
                    {explainAll && <span className="tile-analogy">{item.laymanAnalogy}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Motion Intensity & Shot Structure */}
          <div className="input-panel" style={{ gap: 14 }}>
            <div className="field-group">
              <span className="field-label">Motion Energy / Intensity</span>
              <div className="chip-wrap">
                {VIDEO_INTENSITIES.map((item) => {
                  const active = state.videoIntensity === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={item.analogy}
                      className={`toggle-chip ${active ? 'active' : ''}`}
                      onClick={() => onChange({ videoIntensity: item.id })}
                    >
                      {active && <Check size={13} />}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">Shot Structure & Pacing Beat</span>
              <div className="chip-wrap">
                {VIDEO_DURATIONS.map((item) => {
                  const active = state.videoDuration === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={item.analogy}
                      className={`toggle-chip ${active ? 'active' : ''}`}
                      onClick={() => onChange({ videoDuration: item.id })}
                    >
                      {active && <Check size={13} />}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rail-section">
            <div className="rail-header">
              <div className="rail-title-wrap">
                <h3 className="rail-title">Audio & Soundscape Cues</h3>
                <span className="rail-subtitle">6 sound design profiles for Veo 3 and audio-capable generators</span>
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
                      {active && <Check size={14} color="var(--accent-media)" />}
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

      {/* NEGATIVE PROMPT GUARDRAILS */}
      {show('guardrails') && (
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
      )}
    </div>
  );
};
