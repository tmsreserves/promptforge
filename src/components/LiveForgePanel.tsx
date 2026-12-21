import React, { useState } from 'react';
import {
  AlertTriangle,
  Archive,
  Check,
  Copy,
  Download,
  Eye,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import type {
  ForgedPromptResult,
  PromptDepth,
  StudioId,
  TargetToolId,
} from '../types/promptforge';
import { TARGET_TOOLS_BY_STUDIO } from '../engine/promptAssembler';
import { triggerFileDownload } from '../engine/vaultStore';

interface LiveForgePanelProps {
  studio: StudioId;
  result: ForgedPromptResult;
  targetTool: TargetToolId;
  onChangeTargetTool: (tool: TargetToolId) => void;
  depth: PromptDepth;
  onChangeDepth: (depth: PromptDepth) => void;
  onSaveToVault: () => void;
  onApplyFix: (fixActionId: string) => void;
  combinedFullStack: boolean;
}

export const LiveForgePanel: React.FC<LiveForgePanelProps> = ({
  studio,
  result,
  targetTool,
  onChangeTargetTool,
  depth,
  onChangeDepth,
  onSaveToVault,
  onApplyFix,
  combinedFullStack,
}) => {
  const [xrayMode, setXrayMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  const tools = TARGET_TOOLS_BY_STUDIO[studio];
  const activeToolMeta = tools.find((t) => t.id === targetTool) || tools[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.finalPrompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = result.finalPrompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSave = () => {
    onSaveToVault();
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1800);
  };

  const handleExportPack = () => {
    const headerNote =
      result.exportFilename.endsWith('.md')
        ? `<!-- Forged with PromptForge | Target: ${activeToolMeta.label} | Depth: ${depth} -->\n\n`
        : '';
    triggerFileDownload(result.exportFilename, `${headerNote}${result.finalPrompt}`);
  };

  const strengthColor =
    result.strengthScore >= 80
      ? 'var(--status-ok)'
      : result.strengthScore >= 60
      ? 'var(--status-warn)'
      : 'var(--accent-sme)';

  return (
    <aside className="forge-panel" aria-label="Live Engineered Prompt Inspector">
      {/* Header + Format & Depth Controls */}
      <div className="forge-head">
        <div className="forge-head-top">
          <div className="forge-title">
            <Sparkles size={15} color="var(--accent-media)" />
            <span>Live Engineered Prompt</span>
            {combinedFullStack && (studio === 'ui' || studio === 'engineering') && (
              <span className="recipe-pill-tag" style={{ color: 'var(--accent-eng)' }}>
                Full-Stack Merged
              </span>
            )}
          </div>

          <button
            id="toggle-xray-btn"
            type="button"
            className={`pf-icon-btn ${xrayMode ? 'active' : ''}`}
            style={{ height: 28, padding: '0 9px', fontSize: 11.5 }}
            onClick={() => setXrayMode((v) => !v)}
            title="Highlight why each block of this prompt works"
          >
            <Eye size={13} />
            <span>Prompt X-Ray</span>
          </button>
        </div>

        <div className="forge-controls-row">
          <select
            id="forge-target-tool"
            className="tool-select"
            aria-label="Target AI Formatting"
            value={targetTool}
            onChange={(e) => onChangeTargetTool(e.target.value as TargetToolId)}
            title={activeToolMeta.hint}
          >
            {tools.map((t) => (
              <option key={t.id} value={t.id}>
                Format: {t.label}
              </option>
            ))}
          </select>

          <div className="depth-pills" role="group" aria-label="Prompt Depth">
            {(
              [
                ['quick', 'Quick'],
                ['balanced', 'Balanced'],
                ['exhaustive', 'Exhaustive'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                id={`depth-${id}`}
                type="button"
                className={`depth-pill ${depth === id ? 'active' : ''}`}
                onClick={() => onChangeDepth(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Prompt Strength Meter */}
      <div className="strength-strip">
        <div className="strength-row">
          <span>Prompt Strength</span>
          <strong style={{ color: strengthColor, fontFamily: 'var(--font-mono)' }}>
            {result.strengthScore}%
          </strong>
        </div>
        <div className="strength-meter-track">
          <div
            className="strength-meter-fill"
            style={{ width: `${result.strengthScore}%`, background: strengthColor }}
          />
        </div>
        <div className="strength-checks">
          {result.strengthChecks.map((chk) => (
            <span
              key={chk.label}
              className={`strength-tag ${chk.met ? 'met' : ''}`}
              title={chk.hint}
            >
              {chk.met ? (
                <Check size={11} color="var(--status-ok)" />
              ) : (
                <Info size={11} color="var(--text-muted)" />
              )}
              {chk.label}
            </span>
          ))}
        </div>
      </div>

      {/* Smart Guardrail Alerts */}
      {result.warnings.length > 0 && (
        <div className="guardrails-box" aria-live="polite">
          {result.warnings.map((w) => (
            <div key={w.id} className={`guardrail-item ${w.severity}`}>
              <div className="guardrail-title">
                {w.severity === 'warn' ? (
                  <AlertTriangle size={13} color="var(--status-warn)" />
                ) : (
                  <Lightbulb size={13} color="var(--status-tip)" />
                )}
                <span>{w.title}</span>
              </div>
              <div className="guardrail-desc">{w.explanation}</div>
              {w.fixLabel && w.fixActionId && (
                <button
                  type="button"
                  className="guardrail-fix"
                  onClick={() => onApplyFix(w.fixActionId!)}
                >
                  1-Click Fix: {w.fixLabel}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Output Area: Clean Prompt OR Prompt X-Ray */}
      <div className="forge-body">
        {xrayMode ? (
          <div className="xray-stack" id="prompt-xray-view">
            {result.sections.map((sec) => (
              <div key={sec.id} className={`xray-block cat-${sec.category}`}>
                <div className="xray-head">
                  <span className="xray-label">{sec.label}</span>
                  <span className="recipe-pill-tag">{sec.category}</span>
                </div>
                <div className="xray-content">{sec.content}</div>
                <div className="xray-why">
                  <Lightbulb size={13} color="var(--accent-media)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Why this works:</strong> {sec.whyItWorks}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <pre id="live-prompt-output" className="prompt-pre">
            {result.finalPrompt}
          </pre>
        )}
      </div>

      {/* Action Footer */}
      <div className="forge-footer">
        <div className="forge-actions">
          <button
            id="copy-prompt-btn"
            type="button"
            className="pf-btn-primary"
            style={{ flex: 1 }}
            onClick={handleCopy}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied to Clipboard!' : 'Copy Prompt'}
          </button>

          <button
            id="save-vault-btn"
            type="button"
            className="pf-btn-secondary"
            onClick={handleSave}
          >
            {savedFlash ? <Check size={14} color="var(--status-ok)" /> : <Archive size={14} />}
            {savedFlash ? 'Saved' : 'Save'}
          </button>

          <button
            id="export-pack-btn"
            type="button"
            className="pf-btn-secondary"
            onClick={handleExportPack}
            title={`Download as ${result.exportFilename}`}
          >
            <Download size={14} />
            Export
          </button>
        </div>

        <div className="forge-meta">
          <span>~{result.estimatedTokens} tokens · {result.finalPrompt.length} chars</span>
          <span>{result.exportFilename}</span>
        </div>
      </div>
    </aside>
  );
};
