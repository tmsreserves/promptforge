import type { AppViewMode, VaultItem } from '../types/promptforge';

const VAULT_KEY = 'promptforge_vault_v1';
const PREFS_KEY = 'promptforge_prefs_v1';

export interface UserPrefs {
  defaultViewMode: AppViewMode;
  explainAllChoices: boolean;
}

const DEFAULT_PREFS: UserPrefs = {
  defaultViewMode: 'guided',
  explainAllChoices: false,
};

export const vaultStore = {
  loadItems(): VaultItem[] {
    try {
      const raw = localStorage.getItem(VAULT_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveItems(items: VaultItem[]): void {
    try {
      localStorage.setItem(VAULT_KEY, JSON.stringify(items));
    } catch {
      // Storage quota fallback silently avoided; caller handles UI confirmation
    }
  },

  addItem(item: VaultItem): VaultItem[] {
    const next = [item, ...this.loadItems()];
    this.saveItems(next);
    return next;
  },

  deleteItem(id: string): VaultItem[] {
    const next = this.loadItems().filter((x) => x.id !== id);
    this.saveItems(next);
    return next;
  },

  exportVaultJson(items: VaultItem[]): string {
    return JSON.stringify(
      {
        app: 'PromptForge',
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        items,
      },
      null,
      2
    );
  },

  parseImportedVaultJson(rawText: string): VaultItem[] {
    const parsed = JSON.parse(rawText);
    const list = Array.isArray(parsed) ? parsed : parsed?.items;
    if (!Array.isArray(list)) {
      throw new Error('Invalid PromptForge pack file: expected an items array.');
    }
    return list.filter(
      (item): item is VaultItem =>
        Boolean(item && typeof item.id === 'string' && typeof item.promptText === 'string' && item.studio)
    );
  },

  loadPrefs(): UserPrefs {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return DEFAULT_PREFS;
      return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_PREFS;
    }
  },

  savePrefs(prefs: UserPrefs): void {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
  },
};

export function triggerFileDownload(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
