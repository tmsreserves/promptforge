import React, { useRef, useState } from 'react';
import {
  Archive,
  Check,
  Copy,
  Download,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { StudioId, VaultItem } from '../types/promptforge';
import { triggerFileDownload, vaultStore } from '../engine/vaultStore';

interface VaultDrawerProps {
  open: boolean;
  items: VaultItem[];
  onClose: () => void;
  onReloadItem: (item: VaultItem) => void;
  onDeleteItem: (id: string) => void;
  onImportItems: (items: VaultItem[]) => void;
}

const STUDIO_LABELS: Record<StudioId, string> = {
  media: 'Image & Video',
  ui: 'UI Design',
  engineering: 'Engineering',
  templates: 'Templates',
  sme: 'SME Bot',
};

export const VaultDrawer: React.FC<VaultDrawerProps> = ({
  open,
  items,
  onClose,
  onReloadItem,
  onDeleteItem,
  onImportItems,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleCopy = async (item: VaultItem) => {
    try {
      await navigator.clipboard.writeText(item.promptText);
    } catch {
      // fallback ignored
    }
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleExportAll = () => {
    const json = vaultStore.exportVaultJson(items);
    triggerFileDownload(
      `promptforge-vault-${new Date().toISOString().slice(0, 10)}.json`,
      json,
      'application/json;charset=utf-8'
    );
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = vaultStore.parseImportedVaultJson(text);
      setImportError(null);
      onImportItems(parsed);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Could not import JSON pack.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Prompt Vault"
      onClick={onClose}
    >
      <div className="vault-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="vault-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <Archive size={16} color="var(--accent-media)" />
            <div>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 15 }}>
                Prompt Vault
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                Saved offline in browser · Export portable JSON packs anytime
              </div>
            </div>
          </div>
          <button
            type="button"
            className="rail-arrow"
            onClick={onClose}
            aria-label="Close Prompt Vault"
          >
            <X size={15} />
          </button>
        </div>

        <div
          style={{
            padding: '10px 18px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            className="pf-btn-secondary"
            style={{ flex: 1 }}
            disabled={items.length === 0}
            onClick={handleExportAll}
          >
            <Download size={13} /> Export JSON Pack
          </button>
          <button
            type="button"
            className="pf-btn-secondary"
            style={{ flex: 1 }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={13} /> Import JSON Pack
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
          {importError && (
            <div style={{ width: '100%', fontSize: 11.5, color: 'var(--accent-sme)' }}>
              {importError}
            </div>
          )}
        </div>

        <div className="vault-list">
          {items.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '48px 20px',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              <Archive size={28} style={{ opacity: 0.4, marginBottom: 10 }} />
              <div style={{ color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 4 }}>
                Your Prompt Vault is empty
              </div>
              Click <strong>Save</strong> in the Live Forge panel to bookmark any prompt along with its exact visual tile configuration so you can remix it later.
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="vault-item-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                      {item.title}
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                      <span className="recipe-pill-tag">{STUDIO_LABELS[item.studio]}</span>
                      {item.combinedFullStack && (
                        <span className="recipe-pill-tag" style={{ color: 'var(--accent-eng)' }}>
                          Full-Stack
                        </span>
                      )}
                      <span className="recipe-pill-tag">{item.depth}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="rail-arrow"
                    title="Delete from Vault"
                    onClick={() => onDeleteItem(item.id)}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--text-secondary)',
                    background: 'var(--bg-input)',
                    borderRadius: 6,
                    padding: '8px 10px',
                    maxHeight: 82,
                    overflow: 'hidden',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {item.promptText.slice(0, 220)}
                  {item.promptText.length > 220 ? '...' : ''}
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="pf-btn-secondary"
                    style={{ flex: 1, padding: '6px 10px', fontSize: 12 }}
                    onClick={() => handleCopy(item)}
                  >
                    {copiedId === item.id ? <Check size={13} /> : <Copy size={13} />}
                    {copiedId === item.id ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    className="pf-btn-primary"
                    style={{ flex: 1, padding: '6px 10px', fontSize: 12 }}
                    onClick={() => {
                      onReloadItem(item);
                      onClose();
                    }}
                  >
                    <RotateCcw size={13} />
                    Reload & Remix
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
