import React from 'react';
import {
  Archive,
  BookOpen,
  Compass,
  Hammer,
  LayoutGrid,
  MessageSquarePlus,
  Search,
} from 'lucide-react';
import type { AppViewMode } from '../types/promptforge';

interface HeaderProps {
  viewMode: AppViewMode;
  onChangeViewMode: (mode: AppViewMode) => void;
  explainAll: boolean;
  onToggleExplainAll: () => void;
  vaultCount: number;
  onOpenVault: () => void;
  onOpenQuickJump: () => void;
  onOpenFeedback: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  onChangeViewMode,
  explainAll,
  onToggleExplainAll,
  vaultCount,
  onOpenVault,
  onOpenQuickJump,
  onOpenFeedback,
}) => {
  return (
    <header className="pf-header">
      <div className="pf-header-inner">
        <button
          id="pf-brand-home"
          type="button"
          className="pf-brand"
          onClick={() => onChangeViewMode(viewMode === 'guided' ? 'workbench' : 'guided')}
        >
          <span className="pf-brand-mark" aria-hidden="true">
            <Hammer size={16} strokeWidth={2.5} />
          </span>
          <span className="pf-brand-name">PromptForge</span>
          <span className="pf-brand-tag">Visual Prompt Engineering Studio</span>
        </button>

        {/* Hybrid Guided Start <-> Direct Studio Workbench Switch */}
        <nav className="pf-segmented" aria-label="Workspace View Mode">
          <button
            id="mode-guided-btn"
            type="button"
            className={`pf-seg-btn ${viewMode === 'guided' ? 'active' : ''}`}
            onClick={() => onChangeViewMode('guided')}
          >
            <Compass size={14} />
            Guided Start
          </button>
          <button
            id="mode-workbench-btn"
            type="button"
            className={`pf-seg-btn ${viewMode === 'workbench' ? 'active' : ''}`}
            onClick={() => onChangeViewMode('workbench')}
          >
            <LayoutGrid size={14} />
            Studio Workbench
          </button>
        </nav>

        {/* Global Utilities */}
        <div className="pf-header-actions">
          <button
            id="toggle-explain-btn"
            type="button"
            className={`pf-icon-btn ${explainAll ? 'active' : ''}`}
            onClick={onToggleExplainAll}
            title="Show plain-English analogies directly on every tile"
          >
            <BookOpen size={14} />
            <span>Explain Choices</span>
          </button>

          <button
            id="open-quickjump-btn"
            type="button"
            className="pf-icon-btn"
            onClick={onOpenQuickJump}
            title="Quick Jump across studios, recipes, templates, and SMEs"
          >
            <Search size={14} />
            <span className="pf-kbd">⌘K</span>
          </button>

          <button
            id="open-vault-btn"
            type="button"
            className="pf-icon-btn"
            onClick={onOpenVault}
          >
            <Archive size={14} />
            <span>Vault</span>
            <span className="pf-count-badge">{vaultCount}</span>
          </button>

          <button
            id="open-feedback-btn"
            type="button"
            className="pf-icon-btn"
            onClick={onOpenFeedback}
            title="Share beta feedback or request a template"
          >
            <MessageSquarePlus size={14} color="var(--accent-media)" />
            <span>Feedback</span>
          </button>
        </div>
      </div>
    </header>
  );
};
