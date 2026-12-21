import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  Code2,
  FileText,
  Palette,
  Sparkles,
} from 'lucide-react';
import type { StudioId } from '../types/promptforge';

interface GuidedStartProps {
  onKickstart: (roughIdea: string) => void;
  onEnterStudio: (studio: StudioId) => void;
  onLaunchRecipe: (studio: StudioId, recipeId: string) => void;
}

const EXAMPLE_IDEAS = [
  'Moody neon Tokyo street video at midnight in slow motion',
  'Clean dark habit tracker app with Python backend',
  'Warm editorial recipe journal website with serif headlines',
  'Help me negotiate my apartment lease renewal without drama',
  'Turn ChatGPT into a plain-English contract reviewer bot',
];

const INTENT_CARDS: {
  studio: StudioId;
  title: string;
  desc: string;
  accent: string;
  icon: React.ReactNode;
}[] = [
  {
    studio: 'media',
    title: 'Image & Video',
    desc: 'Pick camera angles, lighting, film styles, lenses, and video motion visually.',
    accent: 'var(--accent-media)',
    icon: <Camera size={17} color="var(--accent-media)" />,
  },
  {
    studio: 'ui',
    title: 'Software UI Design',
    desc: 'Preview live mini-interfaces to lock down aesthetic, layout, palette, and polish.',
    accent: 'var(--accent-ui)',
    icon: <Palette size={17} color="var(--accent-ui)" />,
  },
  {
    studio: 'engineering',
    title: 'Engineering Systems',
    desc: 'Choose stack, architecture, database, security, and testing with conflict checks.',
    accent: 'var(--accent-eng)',
    icon: <Code2 size={17} color="var(--accent-eng)" />,
  },
  {
    studio: 'templates',
    title: 'Prompt Templates',
    desc: 'Fill-in-the-blank frameworks for negotiations, memos, learning, and decisions.',
    accent: 'var(--accent-tpl)',
    icon: <FileText size={17} color="var(--accent-tpl)" />,
  },
  {
    studio: 'sme',
    title: 'SME Bot Personas',
    desc: 'Turn any AI into a tuned expert—Designer, Security Architect, CFO, Tutor & more.',
    accent: 'var(--accent-sme)',
    icon: <Bot size={17} color="var(--accent-sme)" />,
  },
];

const FEATURED_RECIPES: {
  studio: StudioId;
  recipeId: string;
  title: string;
  meta: string;
  badge: string;
}[] = [
  {
    studio: 'media',
    recipeId: 'a24_still',
    title: 'A24 Rainy Neon Film Still',
    meta: '35mm Kodak Portra • Dutch Tilt • Anamorphic',
    badge: 'Photo',
  },
  {
    studio: 'media',
    recipeId: 'drone_reel',
    title: 'Epic Coastal Drone Film',
    meta: 'Video Mode • FPV Swoop • 120fps Slow-Mo',
    badge: 'Video',
  },
  {
    studio: 'ui',
    recipeId: 'linear_saas',
    title: 'Linear-Grade Dark SaaS UI',
    meta: 'Dark Studio • Split Workbench • Obsidian Amber',
    badge: 'UI Design',
  },
  {
    studio: 'engineering',
    recipeId: 'solo_saas',
    title: 'Production SaaS MVP Spec',
    meta: 'Next.js • Modular Monolith • Postgres • RBAC',
    badge: 'Engineering',
  },
];

export const GuidedStart: React.FC<GuidedStartProps> = ({
  onKickstart,
  onEnterStudio,
  onLaunchRecipe,
}) => {
  const [idea, setIdea] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) {
      onEnterStudio('media');
      return;
    }
    onKickstart(idea.trim());
  };

  return (
    <main className="guided-wrap">
      <div className="guided-hero">
        <h1 className="guided-title">Direct any AI like a world-class specialist.</h1>
        <p className="guided-subtitle">
          Describe your rough idea in everyday English—or jump straight into a visual studio to pick styles, layouts, architectures, and expert personas by sight.
        </p>
      </div>

      {/* Offline Rough-Idea Kickstarter */}
      <form className="kickstart-box" onSubmit={handleSubmit}>
        <Sparkles size={18} color="var(--accent-media)" style={{ flexShrink: 0 }} />
        <input
          id="guided-kickstart-input"
          type="text"
          className="kickstart-input"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="What are you making? (e.g. moody neon video, habit tracker app, lease email...)"
        />
        <button id="guided-kickstart-submit" type="submit" className="pf-btn-primary">
          Forge Setup <ArrowRight size={14} />
        </button>
      </form>

      <div className="kickstart-examples">
        {EXAMPLE_IDEAS.map((ex, i) => (
          <button
            key={i}
            type="button"
            className="example-chip"
            onClick={() => onKickstart(ex)}
          >
            {ex}
          </button>
        ))}
      </div>

      {/* 5 Studio Pillars */}
      <div className="guided-section-heading">
        <span>Or open a studio directly</span>
        <button
          type="button"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            textTransform: 'none',
            letterSpacing: 0,
          }}
          onClick={() => onEnterStudio('media')}
        >
          Open Direct Studio Workbench <ArrowRight size={13} />
        </button>
      </div>

      <div className="intent-grid">
        {INTENT_CARDS.map((card) => (
          <button
            key={card.studio}
            id={`guided-enter-${card.studio}`}
            type="button"
            className="intent-card"
            onClick={() => onEnterStudio(card.studio)}
          >
            <div className="intent-card-top">
              <span className="intent-icon">{card.icon}</span>
              <ArrowRight size={15} color="var(--text-muted)" />
            </div>
            <h2 className="intent-title">{card.title}</h2>
            <p className="intent-desc">{card.desc}</p>
          </button>
        ))}
      </div>

      {/* Curated Cross-Studio Recipes */}
      <div className="guided-section-heading">
        <span>Instant Starter Recipes — Click to Pre-Load & Remix</span>
      </div>
      <div className="recipe-showcase-grid">
        {FEATURED_RECIPES.map((rec) => (
          <button
            key={rec.recipeId}
            type="button"
            className="recipe-showcase-card"
            onClick={() => onLaunchRecipe(rec.studio, rec.recipeId)}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span className="tile-label" style={{ fontSize: 13.5 }}>
                  {rec.title}
                </span>
                <span className="recipe-pill-tag">{rec.badge}</span>
              </div>
              <div className="tile-desc">{rec.meta}</div>
            </div>
            <ArrowRight size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          </button>
        ))}
      </div>
    </main>
  );
};
