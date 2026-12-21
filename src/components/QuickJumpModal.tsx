import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { StudioId } from '../types/promptforge';
import { MEDIA_RECIPES } from '../data/mediaCatalog';
import { UI_RECIPES } from '../data/uiCatalog';
import { ENGINEERING_RECIPES } from '../data/engineeringCatalog';
import { PROMPT_TEMPLATES } from '../data/templatesCatalog';
import { SME_PERSONAS } from '../data/smeCatalog';

interface QuickJumpItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  studio: StudioId;
  actionType: 'studio' | 'recipe' | 'template' | 'sme';
  targetId: string;
}

interface QuickJumpModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (item: QuickJumpItem) => void;
}

export const QuickJumpModal: React.FC<QuickJumpModalProps> = ({
  open,
  onClose,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allItems = useMemo<QuickJumpItem[]>(() => {
    const items: QuickJumpItem[] = [
      { id: 'st-media', title: 'Image & Video Studio', subtitle: 'Visual photo & video prompt workbench', badge: 'Studio', studio: 'media', actionType: 'studio', targetId: 'media' },
      { id: 'st-ui', title: 'Software UI Design Studio', subtitle: 'Live mini-UI aesthetic, layout & palette tiles', badge: 'Studio', studio: 'ui', actionType: 'studio', targetId: 'ui' },
      { id: 'st-eng', title: 'Engineering & Systems Studio', subtitle: 'Pick-and-play stack, architecture & security', badge: 'Studio', studio: 'engineering', actionType: 'studio', targetId: 'engineering' },
      { id: 'st-tpl', title: 'Structured Prompt Templates', subtitle: 'Writing, strategy, learning & life frameworks', badge: 'Studio', studio: 'templates', actionType: 'studio', targetId: 'templates' },
      { id: 'st-sme', title: 'SME Bot Persona Library', subtitle: 'Vetted custom expert bot instructions', badge: 'Studio', studio: 'sme', actionType: 'studio', targetId: 'sme' },
      ...MEDIA_RECIPES.map((r) => ({
        id: `rm-${r.id}`,
        title: r.title,
        subtitle: r.subtitle,
        badge: 'Media Recipe',
        studio: 'media' as StudioId,
        actionType: 'recipe' as const,
        targetId: r.id,
      })),
      ...UI_RECIPES.map((r) => ({
        id: `ru-${r.id}`,
        title: r.title,
        subtitle: r.subtitle,
        badge: 'UI Recipe',
        studio: 'ui' as StudioId,
        actionType: 'recipe' as const,
        targetId: r.id,
      })),
      ...ENGINEERING_RECIPES.map((r) => ({
        id: `re-${r.id}`,
        title: r.title,
        subtitle: r.subtitle,
        badge: 'Eng Recipe',
        studio: 'engineering' as StudioId,
        actionType: 'recipe' as const,
        targetId: r.id,
      })),
      ...PROMPT_TEMPLATES.map((t) => ({
        id: `tp-${t.id}`,
        title: t.title,
        subtitle: t.subtitle,
        badge: t.category,
        studio: 'templates' as StudioId,
        actionType: 'template' as const,
        targetId: t.id,
      })),
      ...SME_PERSONAS.map((s) => ({
        id: `sm-${s.id}`,
        title: s.name,
        subtitle: s.tagline,
        badge: 'SME Bot',
        studio: 'sme' as StudioId,
        actionType: 'sme' as const,
        targetId: s.id,
      })),
    ];
    return items;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 14);
    return allItems
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.badge.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div
      className="overlay-backdrop centered"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Jump Palette"
      onClick={onClose}
    >
      <div className="quickjump-modal" onClick={(e) => e.stopPropagation()}>
        <div className="quickjump-input-row">
          <Search size={16} color="var(--text-muted)" />
          <input
            ref={inputRef}
            type="text"
            className="kickstart-input"
            style={{ fontSize: 14 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any studio, recipe, template, or SME bot..."
          />
          <button type="button" className="rail-arrow" onClick={onClose} aria-label="Close Quick Jump">
            <X size={14} />
          </button>
        </div>

        <div className="quickjump-results">
          {filtered.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              No matching studio, recipe, template, or SME found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="quickjump-item"
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {item.subtitle}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <span className="recipe-pill-tag">{item.badge}</span>
                  <ArrowRight size={13} color="var(--text-muted)" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
