import React, { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  Camera,
  Code2,
  FileText,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  AppViewMode,
  EngineeringState,
  MediaState,
  PromptDepth,
  SmeState,
  StudioId,
  TargetToolId,
  TemplatesState,
  UiState,
  VaultItem,
} from './types/promptforge';
import { DEFAULT_MEDIA_STATE, MEDIA_RECIPES } from './data/mediaCatalog';
import { DEFAULT_UI_STATE, UI_RECIPES } from './data/uiCatalog';
import { DEFAULT_ENGINEERING_STATE, ENGINEERING_RECIPES } from './data/engineeringCatalog';
import { DEFAULT_TEMPLATES_STATE, PROMPT_TEMPLATES } from './data/templatesCatalog';
import { DEFAULT_SME_STATE, SME_PERSONAS } from './data/smeCatalog';
import {
  TARGET_TOOLS_BY_STUDIO,
  forgeEngineeringPrompt,
  forgeMediaPrompt,
  forgeSmePrompt,
  forgeTemplatePrompt,
  forgeUiPrompt,
} from './engine/promptAssembler';
import { matchRoughIdea } from './engine/kickstartMatcher';
import { vaultStore } from './engine/vaultStore';
import { Header } from './components/Header';
import { GuidedStart } from './components/GuidedStart';
import { ImageVideoStudio } from './components/ImageVideoStudio';
import { UiDesignStudio } from './components/UiDesignStudio';
import { EngineeringStudio } from './components/EngineeringStudio';
import { TemplatesStudio } from './components/TemplatesStudio';
import { SmeBotsStudio } from './components/SmeBotsStudio';
import { LiveForgePanel } from './components/LiveForgePanel';
import { VaultDrawer } from './components/VaultDrawer';
import { QuickJumpModal } from './components/QuickJumpModal';
import { FeedbackModal } from './components/FeedbackModal';

const STUDIO_TABS: {
  id: StudioId;
  label: string;
  accent: string;
  icon: React.ReactNode;
}[] = [
  { id: 'media', label: 'Image & Video', accent: 'var(--accent-media)', icon: <Camera size={14} /> },
  { id: 'ui', label: 'UI Design', accent: 'var(--accent-ui)', icon: <Palette size={14} /> },
  { id: 'engineering', label: 'Engineering Systems', accent: 'var(--accent-eng)', icon: <Code2 size={14} /> },
  { id: 'templates', label: 'Prompt Templates', accent: 'var(--accent-tpl)', icon: <FileText size={14} /> },
  { id: 'sme', label: 'SME Bots', accent: 'var(--accent-sme)', icon: <Bot size={14} /> },
];

export function App() {
  const initialPrefs = useMemo(() => vaultStore.loadPrefs(), []);

  const [viewMode, setViewMode] = useState<AppViewMode>(initialPrefs.defaultViewMode);
  const [defaultToWorkbench, setDefaultToWorkbench] = useState<boolean>(
    initialPrefs.defaultViewMode === 'workbench'
  );
  const [explainAll, setExplainAll] = useState<boolean>(initialPrefs.explainAllChoices);

  const [activeStudio, setActiveStudio] = useState<StudioId>('media');
  const [depth, setDepth] = useState<PromptDepth>('balanced');
  const [fullStackBridge, setFullStackBridge] = useState<boolean>(false);
  const [kickstartNotice, setKickstartNotice] = useState<string | null>(null);

  const [targetTools, setTargetTools] = useState<Record<StudioId, TargetToolId>>({
    media: 'universal',
    ui: 'universal',
    engineering: 'universal',
    templates: 'universal',
    sme: 'universal',
  });

  // Five studio states
  const [mediaState, setMediaState] = useState<MediaState>(DEFAULT_MEDIA_STATE);
  const [uiState, setUiState] = useState<UiState>(DEFAULT_UI_STATE);
  const [engState, setEngState] = useState<EngineeringState>(DEFAULT_ENGINEERING_STATE);
  const [tplState, setTplState] = useState<TemplatesState>(DEFAULT_TEMPLATES_STATE);
  const [smeState, setSmeState] = useState<SmeState>(DEFAULT_SME_STATE);

  // Vault, Quick Jump & Feedback
  const [vaultItems, setVaultItems] = useState<VaultItem[]>(() => vaultStore.loadItems());
  const [vaultOpen, setVaultOpen] = useState(false);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  // Persist lightweight prefs
  useEffect(() => {
    vaultStore.savePrefs({
      defaultViewMode: defaultToWorkbench ? 'workbench' : 'guided',
      explainAllChoices: explainAll,
    });
  }, [defaultToWorkbench, explainAll]);

  // Global keyboard shortcuts (Cmd/Ctrl + K, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickJumpOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setQuickJumpOpen(false);
        setVaultOpen(false);
        setFeedbackOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Automatically pick Veo/Sora when switching Media studio to video if still on Midjourney
  const handleMediaChange = (patch: Partial<MediaState>) => {
    setMediaState((prev) => ({ ...prev, ...patch }));
    if (patch.mode === 'video' && targetTools.media === 'midjourney') {
      setTargetTools((prev) => ({ ...prev, media: 'veo_sora' }));
    }
  };

  const activeTargetTool = targetTools[activeStudio];

  const forgedResult = useMemo(() => {
    switch (activeStudio) {
      case 'media':
        return forgeMediaPrompt(mediaState, depth, activeTargetTool);
      case 'ui':
        return forgeUiPrompt(
          uiState,
          depth,
          activeTargetTool,
          fullStackBridge ? engState : undefined
        );
      case 'engineering':
        return forgeEngineeringPrompt(
          engState,
          depth,
          activeTargetTool,
          fullStackBridge ? uiState : undefined
        );
      case 'templates':
        return forgeTemplatePrompt(tplState, depth, activeTargetTool);
      case 'sme':
        return forgeSmePrompt(smeState, depth, activeTargetTool);
    }
  }, [
    activeStudio,
    mediaState,
    uiState,
    engState,
    tplState,
    smeState,
    depth,
    activeTargetTool,
    fullStackBridge,
  ]);

  const handleKickstart = (roughIdea: string) => {
    const matched = matchRoughIdea(roughIdea);
    if (matched.mediaPatch) handleMediaChange(matched.mediaPatch);
    if (matched.uiPatch) setUiState((prev) => ({ ...prev, ...matched.uiPatch }));
    if (matched.engineeringPatch) setEngState((prev) => ({ ...prev, ...matched.engineeringPatch }));
    if (matched.templatesPatch) {
      setTplState((prev) => ({
        ...prev,
        ...matched.templatesPatch,
        fieldValues: {
          ...prev.fieldValues,
          ...(matched.templatesPatch?.fieldValues || {}),
        },
      }));
    }
    if (matched.smePatch) setSmeState((prev) => ({ ...prev, ...matched.smePatch }));
    if (matched.bridgeFullStack) setFullStackBridge(true);

    setActiveStudio(matched.studio);
    setViewMode('workbench');
    setKickstartNotice(matched.summary);
  };

  const handleLaunchRecipe = (studio: StudioId, recipeId: string) => {
    if (studio === 'media') {
      const r = MEDIA_RECIPES.find((x) => x.id === recipeId);
      if (r) handleMediaChange(r.patch);
    } else if (studio === 'ui') {
      const r = UI_RECIPES.find((x) => x.id === recipeId);
      if (r) setUiState((prev) => ({ ...prev, ...r.patch }));
    } else if (studio === 'engineering') {
      const r = ENGINEERING_RECIPES.find((x) => x.id === recipeId);
      if (r) setEngState((prev) => ({ ...prev, ...r.patch }));
    }
    setActiveStudio(studio);
    setViewMode('workbench');
    setKickstartNotice('Starter recipe loaded—tweak any tile to make it yours.');
  };

  const handleApplyFix = (fixActionId: string) => {
    const [scope, key, val] = fixActionId.split(':');
    if (scope === 'tool') {
      setTargetTools((prev) => ({ ...prev, [activeStudio]: key as TargetToolId }));
    } else if (scope === 'media') {
      setMediaState((prev) => ({ ...prev, [key]: val }));
    } else if (scope === 'ui') {
      setUiState((prev) => ({ ...prev, [key]: val }));
    } else if (scope === 'eng') {
      setEngState((prev) => ({ ...prev, [key]: val }));
    }
  };

  const buildVaultTitle = (): string => {
    if (activeStudio === 'media') {
      const base = mediaState.subject.trim() || 'Visual Prompt';
      return `${mediaState.mode === 'video' ? 'Video' : 'Photo'}: ${base.slice(0, 44)}`;
    }
    if (activeStudio === 'ui') {
      return `${fullStackBridge ? 'Full-Stack: ' : 'UI: '}${(uiState.appIdea.trim() || 'App Design').slice(0, 44)}`;
    }
    if (activeStudio === 'engineering') {
      return `${fullStackBridge ? 'Full-Stack: ' : 'Eng: '}${(engState.projectGoal.trim() || 'System Spec').slice(0, 44)}`;
    }
    if (activeStudio === 'templates') {
      const tpl = PROMPT_TEMPLATES.find((t) => t.id === tplState.selectedTemplateId);
      return tpl ? tpl.title : 'Structured Prompt';
    }
    const sme = SME_PERSONAS.find((p) => p.id === smeState.selectedSmeId);
    return sme ? `SME Bot: ${sme.name}` : 'SME Custom Bot';
  };

  const handleSaveToVault = () => {
    const newItem: VaultItem = {
      id: `pf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: buildVaultTitle(),
      studio: activeStudio,
      combinedFullStack: fullStackBridge && (activeStudio === 'ui' || activeStudio === 'engineering'),
      targetTool: activeTargetTool,
      depth,
      promptText: forgedResult.finalPrompt,
      createdAt: new Date().toISOString(),
      tags: [activeStudio, depth, activeTargetTool],
      snapshot: {
        media: activeStudio === 'media' ? mediaState : undefined,
        ui: activeStudio === 'ui' || fullStackBridge ? uiState : undefined,
        engineering: activeStudio === 'engineering' || fullStackBridge ? engState : undefined,
        templates: activeStudio === 'templates' ? tplState : undefined,
        sme: activeStudio === 'sme' ? smeState : undefined,
      },
    };
    const next = vaultStore.addItem(newItem);
    setVaultItems(next);
  };

  const handleReloadVaultItem = (item: VaultItem) => {
    if (item.snapshot.media) setMediaState({ ...DEFAULT_MEDIA_STATE, ...item.snapshot.media });
    if (item.snapshot.ui) setUiState(item.snapshot.ui);
    if (item.snapshot.engineering) setEngState(item.snapshot.engineering);
    if (item.snapshot.templates) setTplState(item.snapshot.templates);
    if (item.snapshot.sme) setSmeState(item.snapshot.sme);
    setFullStackBridge(Boolean(item.combinedFullStack));
    setDepth(item.depth);

    const validTools = TARGET_TOOLS_BY_STUDIO[item.studio].map((t) => t.id);
    if (validTools.includes(item.targetTool)) {
      setTargetTools((prev) => ({ ...prev, [item.studio]: item.targetTool }));
    }

    setActiveStudio(item.studio);
    setViewMode('workbench');
    setKickstartNotice(`Reloaded "${item.title}" from your Prompt Vault.`);
  };

  const handleDeleteVaultItem = (id: string) => {
    setVaultItems(vaultStore.deleteItem(id));
  };

  const handleImportVaultItems = (imported: VaultItem[]) => {
    const existingIds = new Set(vaultItems.map((i) => i.id));
    const merged = [
      ...imported.filter((i) => !existingIds.has(i.id)),
      ...vaultItems,
    ];
    vaultStore.saveItems(merged);
    setVaultItems(merged);
  };

  return (
    <div className="app-shell">
      <Header
        viewMode={viewMode}
        onChangeViewMode={(mode) => setViewMode(mode)}
        explainAll={explainAll}
        onToggleExplainAll={() => setExplainAll((v) => !v)}
        vaultCount={vaultItems.length}
        onOpenVault={() => setVaultOpen(true)}
        onOpenQuickJump={() => setQuickJumpOpen(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      {viewMode === 'guided' ? (
        <GuidedStart
          onKickstart={handleKickstart}
          onEnterStudio={(studio) => {
            setActiveStudio(studio);
            setViewMode('workbench');
          }}
          onLaunchRecipe={handleLaunchRecipe}
        />
      ) : (
        <>
          {/* 5-Pillar Studio Tab Rail */}
          <div className="studio-nav-bar">
            <div className="studio-nav-inner">
              <div className="studio-tabs" role="tablist" aria-label="Prompt Studios">
                {STUDIO_TABS.map((tab) => {
                  const active = tab.id === activeStudio;
                  return (
                    <button
                      key={tab.id}
                      id={`studio-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`studio-tab ${active ? 'active' : ''}`}
                      onClick={() => {
                        setActiveStudio(tab.id);
                        setKickstartNotice(null);
                      }}
                    >
                      <span
                        className="studio-tab-dot"
                        style={{ background: tab.accent }}
                        aria-hidden="true"
                      />
                      {tab.icon}
                      <span>{tab.label}</span>
                      {active && (
                        <span
                          className="studio-tab-indicator"
                          style={{ background: tab.accent }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <label className="default-workbench-check" title="Open directly in Studio Workbench on next visit">
                <input
                  type="checkbox"
                  checked={defaultToWorkbench}
                  onChange={(e) => setDefaultToWorkbench(e.target.checked)}
                />
                <span>Default to Workbench</span>
              </label>
            </div>
          </div>

          {/* Main Split Workbench */}
          <main className="workbench-layout">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
              {kickstartNotice && (
                <div className="kickstart-banner">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Sparkles size={14} color="var(--accent-media)" />
                    {kickstartNotice}
                  </span>
                  <button
                    type="button"
                    className="rail-arrow"
                    onClick={() => setKickstartNotice(null)}
                    aria-label="Dismiss notice"
                  >
                    <X size={13} />
                  </button>
                </div>
              )}

              {activeStudio === 'media' && (
                <ImageVideoStudio
                  state={mediaState}
                  onChange={handleMediaChange}
                  explainAll={explainAll}
                />
              )}

              {activeStudio === 'ui' && (
                <UiDesignStudio
                  state={uiState}
                  onChange={(patch) => setUiState((prev) => ({ ...prev, ...patch }))}
                  explainAll={explainAll}
                  fullStackBridge={fullStackBridge}
                  onToggleBridge={() => setFullStackBridge((v) => !v)}
                  onJumpToEngineering={() => setActiveStudio('engineering')}
                />
              )}

              {activeStudio === 'engineering' && (
                <EngineeringStudio
                  state={engState}
                  onChange={(patch) => setEngState((prev) => ({ ...prev, ...patch }))}
                  explainAll={explainAll}
                  fullStackBridge={fullStackBridge}
                  onToggleBridge={() => setFullStackBridge((v) => !v)}
                  onJumpToUi={() => setActiveStudio('ui')}
                />
              )}

              {activeStudio === 'templates' && (
                <TemplatesStudio
                  state={tplState}
                  onChange={(patch) => setTplState((prev) => ({ ...prev, ...patch }))}
                  explainAll={explainAll}
                />
              )}

              {activeStudio === 'sme' && (
                <SmeBotsStudio
                  state={smeState}
                  onChange={(patch) => setSmeState((prev) => ({ ...prev, ...patch }))}
                  explainAll={explainAll}
                />
              )}
            </div>

            <LiveForgePanel
              studio={activeStudio}
              result={forgedResult}
              targetTool={activeTargetTool}
              onChangeTargetTool={(tool) =>
                setTargetTools((prev) => ({ ...prev, [activeStudio]: tool }))
              }
              depth={depth}
              onChangeDepth={setDepth}
              onSaveToVault={handleSaveToVault}
              onApplyFix={handleApplyFix}
              combinedFullStack={fullStackBridge}
            />
          </main>
        </>
      )}

      <VaultDrawer
        open={vaultOpen}
        items={vaultItems}
        onClose={() => setVaultOpen(false)}
        onReloadItem={handleReloadVaultItem}
        onDeleteItem={handleDeleteVaultItem}
        onImportItems={handleImportVaultItems}
      />

      <QuickJumpModal
        open={quickJumpOpen}
        onClose={() => setQuickJumpOpen(false)}
        onSelect={(item) => {
          if (item.actionType === 'studio') {
            setActiveStudio(item.studio);
            setViewMode('workbench');
          } else if (item.actionType === 'recipe') {
            handleLaunchRecipe(item.studio, item.targetId);
          } else if (item.actionType === 'template') {
            setTplState((prev) => ({ ...prev, selectedTemplateId: item.targetId }));
            setActiveStudio('templates');
            setViewMode('workbench');
          } else if (item.actionType === 'sme') {
            setSmeState((prev) => ({ ...prev, selectedSmeId: item.targetId }));
            setActiveStudio('sme');
            setViewMode('workbench');
          }
        }}
      />
      <FeedbackModal
        open={feedbackOpen}
        viewMode={viewMode}
        activeStudio={activeStudio}
        onClose={() => setFeedbackOpen(false)}
      />
    </div>
  );
}

export default App;
