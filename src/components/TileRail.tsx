import React, { useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import type { BaseTile } from '../types/promptforge';

interface TileRailProps<T extends BaseTile> {
  id: string;
  title: string;
  subtitle?: string;
  items: T[];
  selectedId: string;
  onSelect: (id: string) => void;
  explainAll: boolean;
  tileSize?: 'compact' | 'default' | 'wide';
  renderVisual?: (item: T, isSelected: boolean) => React.ReactNode;
}

export function TileRail<T extends BaseTile>({
  id,
  title,
  subtitle,
  items,
  selectedId,
  onSelect,
  explainAll,
  tileSize = 'default',
  renderVisual,
}: TileRailProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 380,
      behavior: 'smooth',
    });
  };

  return (
    <section className="rail-section" aria-labelledby={`rail-heading-${id}`}>
      <div className="rail-header">
        <div className="rail-title-wrap">
          <h3 id={`rail-heading-${id}`} className="rail-title">
            {title}
          </h3>
          {subtitle && <span className="rail-subtitle">{subtitle}</span>}
        </div>
        <div className="rail-nav-btns">
          <button
            type="button"
            className="rail-arrow"
            onClick={() => scrollByAmount(-1)}
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="rail-arrow"
            onClick={() => scrollByAmount(1)}
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="rail-track" ref={trackRef} role="listbox" aria-label={title}>
        {items.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              id={`tile-${id}-${item.id}`}
              type="button"
              role="option"
              aria-selected={isSelected}
              title={item.laymanAnalogy}
              onClick={() => onSelect(item.id)}
              className={`visual-tile ${tileSize === 'wide' ? 'wide' : tileSize === 'compact' ? 'compact' : ''} ${
                isSelected ? 'selected' : ''
              }`}
            >
              <div className="tile-media">
                {renderVisual ? (
                  renderVisual(item, isSelected)
                ) : item.image ? (
                  <img src={item.image} alt={item.label} loading="lazy" />
                ) : null}
                {item.badge && <span className="tile-badge">{item.badge}</span>}
                {isSelected && (
                  <span className="tile-check" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}
              </div>

              <div className="tile-body">
                <span className="tile-label">{item.label}</span>
                <span className="tile-desc">{item.shortDesc}</span>
                {explainAll && <span className="tile-analogy">{item.laymanAnalogy}</span>}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
