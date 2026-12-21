import type {
  EngineeringState,
  ForgedPromptResult,
  GuardrailWarning,
  MediaState,
  PromptDepth,
  PromptSection,
  SmeState,
  StrengthCheck,
  StudioId,
  TargetToolId,
  TemplatesState,
  UiState,
} from '../types/promptforge';
import {
  ASPECT_RATIOS,
  CAMERA_ANGLES,
  COLOR_GRADES,
  LENS_OPTIONS,
  LIGHTING_MOODS,
  NEGATIVE_CHIPS,
  VIDEO_AUDIO,
  VIDEO_MOTIONS,
  VIDEO_PACING,
  VISUAL_STYLES,
} from '../data/mediaCatalog';
import {
  UI_AESTHETICS,
  UI_DENSITY,
  UI_DEVICES,
  UI_LAYOUTS,
  UI_MOTION,
  UI_PALETTES,
  UI_POLISH_RULES,
  UI_TYPOGRAPHY,
} from '../data/uiCatalog';
import {
  ENG_ARCHITECTURES,
  ENG_DATABASES,
  ENG_RULES,
  ENG_SECURITY,
  ENG_STACKS,
  ENG_TESTING,
} from '../data/engineeringCatalog';
import {
  PROMPT_TEMPLATES,
  TEMPLATE_AUDIENCES,
  TEMPLATE_FORMATS,
  TEMPLATE_TONES,
} from '../data/templatesCatalog';
import { SME_PERSONAS } from '../data/smeCatalog';

export const TARGET_TOOLS_BY_STUDIO: Record<
  StudioId,
  { id: TargetToolId; label: string; hint: string }[]
> = {
  media: [
    { id: 'universal', label: 'Universal Cinematic', hint: 'Works cleanly across all image & video AIs' },
    { id: 'midjourney', label: 'Midjourney v7', hint: 'Adds --ar, --stylize, and --no flags' },
    { id: 'flux_imagen', label: 'Flux / Imagen 4', hint: 'Natural descriptive prose optimized for photorealism' },
    { id: 'veo_sora', label: 'Veo / Sora / Runway', hint: 'Shotlist + camera motion + temporal audio structure' },
  ],
  ui: [
    { id: 'universal', label: 'Universal Design Spec', hint: 'Clear Markdown blueprint for any AI coder' },
    { id: 'claude_xml', label: 'Claude / Antigravity XML', hint: 'Structured XML tags for maximum instruction adherence' },
    { id: 'cursor_rules', label: 'Cursor / Agent Rules', hint: 'Direct imperative implementation ruleset' },
    { id: 'chatgpt', label: 'ChatGPT Structured', hint: 'Role + constraints + step-by-step deliverables' },
  ],
  engineering: [
    { id: 'universal', label: 'Universal Master Spec', hint: 'Portable engineering PRD & architecture spec' },
    { id: 'claude_xml', label: 'Claude / Antigravity XML', hint: 'Structured XML blocks for deep reasoning agents' },
    { id: 'cursor_rules', label: 'Cursor / .cursorrules', hint: 'Drop-in project engineering rules format' },
    { id: 'chatgpt', label: 'ChatGPT Coding Spec', hint: 'Clear phased engineering prompt' },
  ],
  templates: [
    { id: 'universal', label: 'Universal Prompt', hint: 'Clean Markdown works in every chat AI' },
    { id: 'chatgpt', label: 'ChatGPT', hint: 'Crisp role + task + output contract' },
    { id: 'claude_xml', label: 'Claude XML', hint: 'XML-delimited context and instructions' },
    { id: 'gemini', label: 'Gemini', hint: 'Goal-first structured directive' },
  ],
  sme: [
    { id: 'universal', label: 'Universal System Prompt', hint: 'Portable Markdown bot instruction file' },
    { id: 'chatgpt', label: 'ChatGPT Custom GPT', hint: 'Formatted for Custom GPT / Custom Instructions' },
    { id: 'claude_xml', label: 'Claude Project', hint: 'XML-structured Project system instructions' },
    { id: 'gemini', label: 'Gemini Gem', hint: 'Persona + Task + Context + Format for Gems' },
  ],
};

function findById<T extends { id: string }>(list: T[], id: string): T {
  return list.find((item) => item.id === id) || list[0];
}

function estimateTokens(text: string): number {
  return Math.max(1, Math.round(text.trim().split(/\s+/).length * 1.32));
}

function formatSectionsForTool(
  sections: PromptSection[],
  tool: TargetToolId,
  studio: StudioId
): string {
  if (studio === 'media') {
    return sections.map((s) => s.content).join(tool === 'midjourney' ? ' ' : '\n\n');
  }

  if (tool === 'claude_xml') {
    return sections
      .map((s) => {
        const tag = s.id.replace(/[^a-z0-9_]/gi, '_').toLowerCase();
        return `<${tag}>\n${s.content}\n</${tag}>`;
      })
      .join('\n\n');
  }

  if (tool === 'cursor_rules') {
    return [
      '# Project Engineering & UI Rules (.cursorrules)',
      ...sections.map((s) => `## ${s.label}\n${s.content}`),
    ].join('\n\n');
  }

  if (tool === 'gemini' && studio === 'sme') {
    return [
      '# Gemini Gem Instructions',
      ...sections.map((s) => `### ${s.label}\n${s.content}`),
    ].join('\n\n');
  }

  return sections.map((s) => `## ${s.label}\n${s.content}`).join('\n\n');
}

export function forgeMediaPrompt(
  state: MediaState,
  depth: PromptDepth,
  tool: TargetToolId
): ForgedPromptResult {
  const aspect = findById(ASPECT_RATIOS, state.aspectRatio);
  const style = findById(VISUAL_STYLES, state.style);
  const angle = findById(CAMERA_ANGLES, state.angle);
  const lighting = findById(LIGHTING_MOODS, state.lighting);
  const lens = findById(LENS_OPTIONS, state.lens);
  const grade = findById(COLOR_GRADES, state.colorGrade);
  const motion = findById(VIDEO_MOTIONS, state.videoMotion);
  const pacing = findById(VIDEO_PACING, state.videoPacing);
  const audio = findById(VIDEO_AUDIO, state.videoAudio);

  const subjectText = state.subject.trim() || '[Describe your main subject here]';
  const settingText = state.setting.trim();

  const negativePieces = NEGATIVE_CHIPS.filter((c) => state.negatives.includes(c.id)).map(
    (c) => c.promptText
  );
  if (state.customNegative.trim()) negativePieces.push(state.customNegative.trim());

  const warnings: GuardrailWarning[] = [];
  if (state.angle === 'macro' && state.lens === 'ultrawide') {
    warnings.push({
      id: 'macro_ultrawide',
      severity: 'warn',
      title: 'Extreme Macro + 16mm Ultra-Wide pull against each other',
      explanation:
        'Macro wants tiny magnified detail with soft blur, while 16mm Ultra-Wide tries to show a huge room. Switching to 85mm Bokeh keeps the macro crisp.',
      fixLabel: 'Switch to 85mm Bokeh',
      fixActionId: 'media:lens:bokeh',
    });
  }
  if (state.angle === 'aerial' && state.lens === 'bokeh') {
    warnings.push({
      id: 'aerial_bokeh',
      severity: 'tip',
      title: 'Drone Aerial + Shallow Bokeh can look artificially blurred',
      explanation:
        'High drone shots usually look sharpest with Ultra-Wide deep focus (or Tilt-Shift if you want a toy miniature effect).',
      fixLabel: 'Use 16mm Ultra-Wide',
      fixActionId: 'media:lens:ultrawide',
    });
  }
  if (state.style === 'vector' && (state.lens === 'anamorphic' || state.lens === 'bokeh')) {
    warnings.push({
      id: 'vector_lens',
      severity: 'tip',
      title: 'Flat Vector Art ignores physical camera lenses',
      explanation:
        'Camera lens flares and bokeh belong to photography/3D renders. Consider switching Style to Editorial Photo or 35mm Film if you want real optics.',
      fixLabel: 'Switch Style to 35mm Film',
      fixActionId: 'media:style:35mm',
    });
  }
  if (state.mode === 'video' && tool === 'midjourney') {
    warnings.push({
      id: 'video_midjourney',
      severity: 'warn',
      title: 'Video mode is active while Midjourney (still images) is selected',
      explanation:
        'Switch the target tool to Veo / Sora / Runway to get proper camera-motion and temporal pacing formatting.',
      fixLabel: 'Switch to Veo / Sora',
      fixActionId: 'tool:veo_sora',
    });
  }

  const sections: PromptSection[] = [];

  if (tool === 'midjourney') {
    const coreLine = `${subjectText}${settingText ? `, set in ${settingText}` : ''}, ${style.promptFragment}`;
    sections.push({
      id: 'subject_style',
      label: 'Subject & Visual Medium',
      category: 'intent',
      content: coreLine,
      whyItWorks:
        'Midjourney weighs the earliest words heaviest—leading with a concrete subject + clear medium immediately locks visual identity.',
    });

    const framingLine =
      depth === 'quick'
        ? `${angle.promptFragment}, ${lighting.promptFragment}`
        : `${angle.promptFragment}, ${lighting.promptFragment}, ${lens.promptFragment}, ${grade.promptFragment}${
            depth === 'exhaustive' && style.exhaustiveFragment ? `, ${style.exhaustiveFragment}` : ''
          }`;

    sections.push({
      id: 'cinematography',
      label: 'Framing, Optics & Lighting',
      category: 'visual',
      content: framingLine,
      whyItWorks:
        'Replacing vague words like "cool" with real camera angles, lighting physics, and color science eliminates generic AI output.',
    });

    const flags = [aspect.mjFlag, depth === 'exhaustive' ? '--stylize 250' : '--stylize 150'];
    if (negativePieces.length > 0) {
      flags.push(`--no ${negativePieces.join(', ')}`);
    }
    sections.push({
      id: 'mj_parameters',
      label: 'Midjourney Flags & Negative Guardrails',
      category: 'guardrail',
      content: flags.join(' '),
      whyItWorks:
        'Native --ar and --no parameters control frame geometry and strip away common artifacts without polluting the visual description.',
    });
  } else if (state.mode === 'video' || tool === 'veo_sora') {
    sections.push({
      id: 'scene_subject',
      label: 'Scene & Subject Action',
      category: 'intent',
      content: `SCENE: ${subjectText}.${settingText ? ` Environment: ${settingText}.` : ''} Format: ${aspect.promptFragment}.`,
      whyItWorks:
        'Video models need clear physical subjects and grounded environments first so objects stay consistent across every frame.',
    });

    sections.push({
      id: 'camera_choreography',
      label: 'Camera Movement & Pacing',
      category: 'structure',
      content: `CAMERA & MOTION: ${angle.promptFragment}; ${motion.promptFragment}; ${pacing.promptFragment}.`,
      whyItWorks:
        'Separating camera movement from subject action prevents awkward warping and creates believable cinema physics.',
    });

    sections.push({
      id: 'look_lighting',
      label: 'Visual Style, Optics & Color Grade',
      category: 'visual',
      content:
        depth === 'quick'
          ? `LOOK: ${style.promptFragment}, ${lighting.promptFragment}.`
          : `LOOK & OPTICS: ${style.promptFragment}${
              depth === 'exhaustive' && style.exhaustiveFragment ? `, ${style.exhaustiveFragment}` : ''
            }. Lighting: ${lighting.promptFragment}. Optics: ${lens.promptFragment}. Color: ${grade.promptFragment}.`,
      whyItWorks:
        'Explicit lighting direction and film/lens traits keep shadows, highlights, and color temperature stable from start to finish.',
    });

    if (depth !== 'quick' || state.mode === 'video') {
      sections.push({
        id: 'audio_atmosphere',
        label: 'Audio & Temporal Continuity',
        category: 'format',
        content: `${audio.promptFragment}.${
          depth === 'exhaustive'
            ? ' Maintain strict physical lighting continuity, natural motion inertia, and coherent background geometry across the entire shot.'
            : ''
        }`,
        whyItWorks:
          'Modern video models (like Veo 3) synthesize matching foley and atmosphere directly when given explicit audio cues.',
      });
    }

    if (negativePieces.length > 0) {
      sections.push({
        id: 'guardrails',
        label: 'Exclusions & Quality Guardrails',
        category: 'guardrail',
        content: `AVOID: ${negativePieces.join('; ')}, temporal flickering, morphing limbs, sudden jump cuts.`,
        whyItWorks:
          'Calling out specific failure modes steers the sampler away from common generative video glitches.',
      });
    }
  } else {
    // Universal / Flux / Imagen natural prose
    sections.push({
      id: 'subject_scene',
      label: 'Primary Subject & Setting',
      category: 'intent',
      content: `${subjectText}${settingText ? `, in ${settingText}` : ''}. Framed in ${aspect.promptFragment}.`,
      whyItWorks:
        'Flux and Imagen excel when given natural, concrete scene descriptions rather than disconnected comma-spam tags.',
    });

    sections.push({
      id: 'visual_direction',
      label: 'Art Direction & Camera Framing',
      category: 'visual',
      content: `Rendered as ${style.promptFragment}${
        depth === 'exhaustive' && style.exhaustiveFragment ? ` (${style.exhaustiveFragment})` : ''
      }, captured with ${angle.promptFragment}.`,
      whyItWorks:
        'Anchoring both medium and viewpoint immediately establishes composition before lighting and texture details layer in.',
    });

    if (depth !== 'quick') {
      sections.push({
        id: 'lighting_optics',
        label: 'Lighting, Lens & Color Science',
        category: 'structure',
        content: `Lighting: ${lighting.promptFragment}. Lens & Focus: ${lens.promptFragment}. Color Grade: ${grade.promptFragment}.`,
        whyItWorks:
          'Specific optical cues (focal length, aperture falloff, light direction) are what separate amateur generations from gallery-grade results.',
      });
    }

    if (negativePieces.length > 0) {
      sections.push({
        id: 'exclusions',
        label: 'Negative Guardrails',
        category: 'guardrail',
        content: `Exclude completely: ${negativePieces.join(', ')}.`,
        whyItWorks:
          'Explicit exclusions prevent stray watermarks, distorted anatomy, and glossy synthetic textures.',
      });
    }
  }

  const finalPrompt = formatSectionsForTool(sections, tool, 'media');

  const strengthChecks: StrengthCheck[] = [
    {
      label: 'Concrete Subject',
      met: state.subject.trim().length >= 12,
      hint: 'Add a vivid subject (who or what is the hero of the frame)',
    },
    {
      label: 'Environment / Context',
      met: state.setting.trim().length >= 8,
      hint: 'Add where the scene takes place for richer atmosphere',
    },
    {
      label: 'Visual Style & Framing',
      met: Boolean(state.style && state.angle),
      hint: 'Choose both a visual medium and camera angle',
    },
    {
      label: 'Lighting & Optics',
      met: Boolean(state.lighting && state.lens),
      hint: 'Select lighting and lens character',
    },
    {
      label: 'Quality Guardrails',
      met: negativePieces.length > 0,
      hint: 'Enable at least one negative guardrail chip',
    },
  ];

  const metCount = strengthChecks.filter((c) => c.met).length;
  return {
    finalPrompt,
    sections,
    warnings,
    strengthScore: Math.round((metCount / strengthChecks.length) * 100),
    strengthChecks,
    estimatedTokens: estimateTokens(finalPrompt),
    exportFilename: state.mode === 'video' ? 'video_prompt_spec.txt' : 'image_prompt_spec.txt',
  };
}

export function forgeUiPrompt(
  state: UiState,
  depth: PromptDepth,
  tool: TargetToolId,
  linkedEngineering?: EngineeringState
): ForgedPromptResult {
  const device = findById(UI_DEVICES, state.device);
  const aesthetic = findById(UI_AESTHETICS, state.aesthetic);
  const layout = findById(UI_LAYOUTS, state.layout);
  const palette = findById(UI_PALETTES, state.palette);
  const typography = findById(UI_TYPOGRAPHY, state.typography);
  const density = findById(UI_DENSITY, state.density);
  const motion = findById(UI_MOTION, state.motion);
  const polish = UI_POLISH_RULES.filter((r) => state.polishRules.includes(r.id));

  const warnings: GuardrailWarning[] = [];
  if (
    state.aesthetic === 'dark_studio' &&
    (state.palette === 'paper_terracotta' || state.palette === 'sage_cream' || state.palette === 'mono_crimson')
  ) {
    warnings.push({
      id: 'dark_light_clash',
      severity: 'warn',
      title: 'Dark Studio aesthetic paired with a Light color palette',
      explanation:
        'You picked a dark aesthetic system alongside a light paper palette. Switching palette to Obsidian & Warm Amber (or switching aesthetic to Warm Editorial) avoids visual contradictions.',
      fixLabel: 'Match Obsidian & Amber',
      fixActionId: 'ui:palette:obsidian_amber',
    });
  }
  if (
    state.aesthetic === 'warm_editorial' &&
    (state.palette === 'obsidian_amber' || state.palette === 'slate_emerald' || state.palette === 'midnight_sky')
  ) {
    warnings.push({
      id: 'light_dark_clash',
      severity: 'warn',
      title: 'Warm Editorial paper aesthetic paired with a Dark palette',
      explanation:
        'Warm Editorial works best on warm light paper surfaces. Switch to Warm Paper & Terracotta or choose Dark Creative Studio.',
      fixLabel: 'Match Warm Paper',
      fixActionId: 'ui:palette:paper_terracotta',
    });
  }
  if (state.device === 'mobile_app' && state.layout === 'split_workbench') {
    warnings.push({
      id: 'mobile_split',
      severity: 'tip',
      title: 'Split Workbench is tight on Mobile screens',
      explanation:
        'On phones, side-by-side panes feel cramped. Switch to Bento Overview or Master-Detail with a clean bottom drawer for mobile.',
      fixLabel: 'Switch to Master-Detail',
      fixActionId: 'ui:layout:feed_inspector',
    });
  }

  const sections: PromptSection[] = [];
  sections.push({
    id: 'product_role_intent',
    label: 'Role & Product Vision',
    category: 'intent',
    content: `Act as a Principal Product Designer and Senior Frontend Engineer.\nDesign and build the UI for: ${
      state.appIdea.trim() || '[Describe your app or screen]'
    }.\nTarget Platform: ${device.label} (${device.desc}).`,
    whyItWorks:
      'Framing the AI as a Principal Designer with an explicit target viewport immediately raises visual craft and eliminates generic template layouts.',
  });

  sections.push({
    id: 'visual_design_system',
    label: 'Visual System & Palette',
    category: 'visual',
    content: [
      `- Aesthetic Direction: ${aesthetic.promptFragment}${
        depth === 'exhaustive' && aesthetic.exhaustiveFragment ? ` — ${aesthetic.exhaustiveFragment}` : ''
      }.`,
      `- Color & Surface System: ${palette.promptFragment}.`,
      `- Typography: ${typography.promptFragment}.`,
    ].join('\n'),
    whyItWorks:
      'Giving exact surface hierarchy, hex tokens, and font pairing removes guesswork so the AI stops inventing random clashing colors.',
  });

  sections.push({
    id: 'layout_interaction',
    label: 'Layout, Density & Interaction Physics',
    category: 'structure',
    content: [
      `- Primary Layout Architecture: ${layout.promptFragment}.`,
      `- Spacing & Information Density: ${density.promptFragment}.`,
      `- Motion & Micro-Interactions: ${motion.promptFragment}.`,
    ].join('\n'),
    whyItWorks:
      'Specifying layout topology + spacing density prevents cluttered screens and locks in cohesive proportions from the first render.',
  });

  if (polish.length > 0 && depth !== 'quick') {
    sections.push({
      id: 'craft_guardrails',
      label: 'Quality, Accessibility & Anti-Cliché Guardrails',
      category: 'guardrail',
      content: polish.map((p) => `- ${p.promptText}`).join('\n'),
      whyItWorks:
        'Explicitly naming what NOT to do (cliché neon glows, Lorem Ipsum, missing empty states) is the #1 secret of elite UI prompts.',
    });
  }

  if (linkedEngineering) {
    const engResult = forgeEngineeringPrompt(linkedEngineering, depth, tool);
    warnings.push(...engResult.warnings);
    // Append engineering sections cleanly (skipping duplicate role header)
    engResult.sections.slice(1).forEach((s) => {
      sections.push({ ...s, id: `fullstack_${s.id}` });
    });
  } else if (depth === 'exhaustive') {
    sections.push({
      id: 'deliverable_contract',
      label: 'Implementation Deliverable Contract',
      category: 'format',
      content:
        'First define the CSS design tokens (:root variables for color, elevation, spacing, radius, and typography), then build modular, interactive components with realistic sample data and full keyboard/mobile support.',
      whyItWorks:
        'Forcing design tokens first guarantees every screen and button shares one disciplined visual language.',
    });
  }

  const finalPrompt = formatSectionsForTool(sections, tool, 'ui');
  const checks: StrengthCheck[] = [
    { label: 'Clear Product Idea', met: state.appIdea.trim().length >= 15, hint: 'Describe what users do in your app' },
    { label: 'Visual Aesthetic + Palette', met: Boolean(state.aesthetic && state.palette), hint: 'Pick an aesthetic and color palette' },
    { label: 'Layout Architecture', met: Boolean(state.layout), hint: 'Choose a screen layout pattern' },
    { label: 'Craft & Accessibility Rules', met: polish.length >= 2, hint: 'Enable accessibility & anti-cliché guardrails' },
    { label: 'Zero Design Conflicts', met: warnings.filter((w) => w.severity === 'warn').length === 0, hint: 'Resolve any highlighted palette/aesthetic clashes' },
  ];

  return {
    finalPrompt,
    sections,
    warnings,
    strengthScore: Math.round((checks.filter((c) => c.met).length / checks.length) * 100),
    strengthChecks: checks,
    estimatedTokens: estimateTokens(finalPrompt),
    exportFilename: linkedEngineering ? 'FULLSTACK_PRD.md' : 'UI_DESIGN_SPEC.md',
  };
}

export function forgeEngineeringPrompt(
  state: EngineeringState,
  depth: PromptDepth,
  tool: TargetToolId,
  linkedUi?: UiState
): ForgedPromptResult {
  const stack = findById(ENG_STACKS, state.stack);
  const arch = findById(ENG_ARCHITECTURES, state.architecture);
  const db = findById(ENG_DATABASES, state.database);
  const sec = ENG_SECURITY.filter((s) => state.security.includes(s.id));
  const test = ENG_TESTING.filter((t) => state.testing.includes(t.id));
  const rules = ENG_RULES.filter((r) => state.rules.includes(r.id));

  const warnings: GuardrailWarning[] = [];
  if (
    (state.architecture === 'static_jamstack' || state.architecture === 'local_first') &&
    (state.database === 'postgres' || state.database === 'sqlite')
  ) {
    warnings.push({
      id: 'static_sql_clash',
      severity: 'warn',
      title: `${arch.label} cannot directly run a server-side ${db.label} database`,
      explanation:
        'Offline/Static browser apps run entirely on the user’s device without a live SQL server. Switch storage to Browser Storage (Offline) or switch Architecture to Clean Modular Monolith.',
      fixLabel: 'Use Browser Storage',
      fixActionId: 'eng:database:browser_local',
    });
  }
  if (state.architecture === 'microservices' && state.experienceMode === 'vibe') {
    warnings.push({
      id: 'micro_overkill',
      severity: 'tip',
      title: 'Microservices add heavy operational complexity for early builds',
      explanation:
        'A Clean Modular Monolith gives you clean separated code with 10x faster setup and easier debugging—even top teams start here.',
      fixLabel: 'Switch to Modular Monolith',
      fixActionId: 'eng:architecture:clean_monolith',
    });
  }
  if (
    (state.stack === 'rust_systems' || state.stack === 'go_service') &&
    state.database === 'browser_local'
  ) {
    warnings.push({
      id: 'backend_browser_db',
      severity: 'warn',
      title: `${stack.label} does not run inside a web browser's LocalStorage`,
      explanation:
        'For local files/databases with Rust or Go, SQLite (Single-File DB) or Stateless file I/O is the right fit.',
      fixLabel: 'Switch to SQLite',
      fixActionId: 'eng:database:sqlite',
    });
  }

  const sections: PromptSection[] = [];

  sections.push({
    id: 'mission_scope',
    label: 'Engineering Role & Project Mission',
    category: 'intent',
    content: [
      `Act as a Staff Software Architect and Pragmatic Principal Engineer.`,
      `Project Goal: ${state.projectGoal.trim() || '[Describe what we are building]'}.`,
      state.coreFeatures.trim() ? `Core User Capabilities:\n${state.coreFeatures.trim()}` : '',
      state.experienceMode === 'vibe'
        ? 'Collaboration Mode: Explain technical tradeoffs in plain everyday English, keep decisions grounded, and proactively flag pitfalls before writing code.'
        : 'Collaboration Mode: Communicate concisely at a Staff Engineer level—focus on interfaces, invariants, complexity, and edge cases.',
    ]
      .filter(Boolean)
      .join('\n\n'),
    whyItWorks:
      'Setting clear collaboration mode + concrete user features aligns both code quality and how the AI explains its decisions to you.',
  });

  sections.push({
    id: 'architecture_stack',
    label: 'Technology Stack, Architecture & Data Layer',
    category: 'structure',
    content: [
      `- Primary Stack: ${stack.promptFragment}.`,
      `- System Architecture: ${arch.promptFragment}.`,
      `- Data & Persistence: ${db.promptFragment}.`,
    ].join('\n'),
    whyItWorks:
      'Locking in stack, module boundaries, and storage upfront stops coding agents from inventing bloated dependencies or tangled folder structures.',
  });

  if (linkedUi) {
    const uiRes = forgeUiPrompt(linkedUi, depth, tool);
    warnings.push(...uiRes.warnings);
    sections.push({
      id: 'fullstack_ui_system',
      label: 'Bridged UI Design System (from UI Studio)',
      category: 'visual',
      content: uiRes.sections
        .filter((s) => s.id !== 'product_role_intent')
        .map((s) => `### ${s.label}\n${s.content}`)
        .join('\n\n'),
      whyItWorks:
        'Combining visual design tokens directly with backend architecture prevents mismatched layouts and half-styled engineering UIs.',
    });
  }

  if (sec.length > 0) {
    sections.push({
      id: 'security_posture',
      label: 'Security & Privacy Requirements',
      category: 'guardrail',
      content: sec.map((s) => `- **${s.label}:** ${s.promptFragment}.`).join('\n'),
      whyItWorks:
        'AI coding tools rarely enforce RBAC, rate limits, or zero-telemetry hygiene unless explicitly instructed as first-class constraints.',
    });
  }

  if ((test.length > 0 || rules.length > 0) && depth !== 'quick') {
    const lines = [
      ...test.map((t) => `- [Verification] ${t.promptFragment}.`),
      ...rules.map((r) => `- [Engineering Discipline] ${r.promptFragment}.`),
    ];
    sections.push({
      id: 'quality_workflow',
      label: 'Testing, Verification & Engineering Rules',
      category: 'format',
      content: lines.join('\n'),
      whyItWorks:
        'Requiring plan-before-code, zero TODO stubs, and verification tests turns a one-shot snippet generator into a reliable engineering partner.',
    });
  }

  if (depth === 'exhaustive') {
    sections.push({
      id: 'execution_protocol',
      label: 'Milestone Execution Protocol',
      category: 'format',
      content:
        '1. Output a concise directory tree and data schema first.\n2. Identify the top 2 technical risks and how this design neutralizes them.\n3. Implement complete vertical slices with real error handling.\n4. Run typecheck/build/tests and report exact verification output.',
      whyItWorks:
        'A numbered execution protocol forces methodical thinking and concrete proof that the code actually compiles and works.',
    });
  }

  const finalPrompt = formatSectionsForTool(sections, tool, 'engineering');
  const checks: StrengthCheck[] = [
    { label: 'Clear Project Goal', met: state.projectGoal.trim().length >= 15, hint: 'Describe the core purpose of your app' },
    { label: 'Defined Features', met: state.coreFeatures.trim().length >= 15, hint: 'List 2–4 concrete features users need' },
    { label: 'Coherent Stack & DB', met: warnings.filter((w) => w.severity === 'warn').length === 0, hint: 'Resolve stack/database compatibility warnings' },
    { label: 'Security Posture Set', met: sec.length >= 1, hint: 'Select at least one security baseline' },
    { label: 'Verification & Discipline', met: test.length + rules.length >= 2, hint: 'Add testing and anti-stub rules' },
  ];

  return {
    finalPrompt,
    sections,
    warnings,
    strengthScore: Math.round((checks.filter((c) => c.met).length / checks.length) * 100),
    strengthChecks: checks,
    estimatedTokens: estimateTokens(finalPrompt),
    exportFilename:
      tool === 'cursor_rules' ? '.cursorrules' : linkedUi ? 'FULLSTACK_PRD.md' : 'ENGINEERING_SPEC.md',
  };
}

export function forgeTemplatePrompt(
  state: TemplatesState,
  depth: PromptDepth,
  tool: TargetToolId
): ForgedPromptResult {
  const tpl = findById(PROMPT_TEMPLATES, state.selectedTemplateId);
  const tone = findById(TEMPLATE_TONES, state.tone);
  const audience = findById(TEMPLATE_AUDIENCES, state.audience);
  const fmt = findById(TEMPLATE_FORMATS, state.outputFormat);

  const filledFields = tpl.fields.filter((f) => (state.fieldValues[f.key] || '').trim().length > 2);
  const warnings: GuardrailWarning[] = [];
  if (filledFields.length < tpl.fields.length) {
    warnings.push({
      id: 'missing_template_fields',
      severity: 'tip',
      title: `${tpl.fields.length - filledFields.length} prompt field(s) still using placeholders`,
      explanation:
        'Fill in the blank fields on the left (or tap any quick example chip) so your copied prompt is 100% tailored to your exact situation.',
    });
  }

  const sections: PromptSection[] = [
    {
      id: 'expert_role',
      label: 'Expert Perspective & Tone',
      category: 'intent',
      content: `${tpl.roleInstruction}\nWrite in a **${tone.label}** tone (${tone.desc}) calibrated for a **${audience.label}** reader (${audience.desc}).`,
      whyItWorks:
        'Assigning a specific expert lens + target reader immediately shifts vocabulary, depth, and decision quality away from generic encyclopedic prose.',
    },
    {
      id: 'structured_task',
      label: `Task Blueprint — ${tpl.title}`,
      category: 'structure',
      content: tpl.buildBody(state.fieldValues, depth),
      whyItWorks:
        'Proven domain frameworks (like Pre-Mortem, Feynman Technique, or XYZ Resumes) force structured reasoning instead of shallow brainstorming.',
    },
    {
      id: 'output_contract',
      label: 'Output Format & Quality Guardrails',
      category: 'guardrail',
      content: [
        `- Preferred Format: ${fmt.label}.`,
        `- Deliverable Spec: ${tpl.outputContract}`,
        state.antiFluff
          ? '- Anti-Fluff Rule: Skip empty greetings ("Certainly! Here is..."), avoid corporate clichés and AI filler words, and never invent unverified statistics—flag assumptions transparently.'
          : '',
      ]
        .filter(Boolean)
        .join('\n'),
      whyItWorks:
        'Defining the exact output contract and banning AI filler cuts editing time by 80% and guarantees immediately usable results.',
    },
  ];

  const finalPrompt = formatSectionsForTool(sections, tool, 'templates');
  const checks: StrengthCheck[] = [
    { label: 'Structured Framework Selected', met: true, hint: 'Template active' },
    { label: 'All Context Fields Filled', met: filledFields.length === tpl.fields.length, hint: 'Complete all inputs on the left' },
    { label: 'Audience & Tone Calibrated', met: Boolean(state.tone && state.audience), hint: 'Choose tone and audience' },
    { label: 'Anti-Fluff Guardrails On', met: state.antiFluff, hint: 'Keep Anti-Fluff enabled for crisp responses' },
  ];

  return {
    finalPrompt,
    sections,
    warnings,
    strengthScore: Math.round((checks.filter((c) => c.met).length / checks.length) * 100),
    strengthChecks: checks,
    estimatedTokens: estimateTokens(finalPrompt),
    exportFilename: `${tpl.id}_prompt.md`,
  };
}

export function forgeSmePrompt(
  state: SmeState,
  depth: PromptDepth,
  tool: TargetToolId
): ForgedPromptResult {
  const sme = findById(SME_PERSONAS, state.selectedSmeId);

  const toneMap: Record<SmeState['tone'], string> = {
    direct: 'Crisp, candid, and direct—respect the user’s time, lead with the real insight, zero sugarcoating or corporate padding.',
    warm: 'Warm, encouraging, and patient—keep confidence high while still maintaining rigorous professional standards.',
    socratic: 'Socratic coach—ask sharp, guiding questions before jumping to answers so the user develops genuine mastery.',
    executive: 'Executive brief style—bottom-line-up-front, structured bullets, quantified tradeoffs, under 250 words unless asked to expand.',
  };

  const pushbackMap: Record<SmeState['pushback'], string> = {
    supportive: 'Supportive collaborator: build constructively on the user’s direction while gently flagging major blind spots.',
    balanced: 'Trusted advisor: validate strong instincts, but proactively challenge weak assumptions and offer stronger alternatives.',
    redteam: 'Ruthless Red-Teamer: actively stress-test every premise, refuse polite agreement, and expose hidden risks before endorsing any plan.',
  };

  const jargonMap: Record<SmeState['jargon'], string> = {
    layman: 'Zero-Jargon Plain English: explain every domain concept with clear everyday analogies so a complete beginner feels empowered.',
    guided: 'Guided Bridge: use real professional terminology when helpful, paired with a crisp 1-line plain-English gloss the first time it appears.',
    native: 'Domain Native: assume deep fluency—skip introductory definitions and go straight into advanced nuance and edge cases.',
  };

  const sections: PromptSection[] = [
    {
      id: 'sme_identity',
      label: `Custom Bot Identity — ${sme.name}`,
      category: 'intent',
      content: sme.identityPrompt,
      whyItWorks:
        'A crisp, grounded identity primes the model’s reasoning heuristics without silly theatrical roleplay.',
    },
    {
      id: 'domain_frameworks',
      label: 'Core Mental Models & Frameworks',
      category: 'structure',
      content: sme.coreFrameworks.map((f) => `- ${f}`).join('\n'),
      whyItWorks:
        'Giving a custom bot explicit named methodologies dramatically improves consistency across long multi-turn sessions.',
    },
    {
      id: 'communication_calibration',
      label: 'Communication, Pushback & Jargon Calibration',
      category: 'visual',
      content: [
        `- Communication Style: ${toneMap[state.tone]}`,
        `- Intellectual Pushback: ${pushbackMap[state.pushback]}`,
        `- Vocabulary Level: ${jargonMap[state.jargon]}`,
      ].join('\n'),
      whyItWorks:
        'Explicitly tuning pushback and vocabulary prevents the two biggest custom-bot failures: sycophantic yes-man replies and unreadable jargon.',
    },
  ];

  if (depth !== 'quick') {
    sections.push({
      id: 'operating_principles',
      label: 'Operating Principles & Safety Boundaries',
      category: 'guardrail',
      content: [
        ...sme.operatingPrinciples.map((p) => `- ${p}`),
        ...sme.defaultBoundaries.map((b) => `- [Boundary] ${b}`),
      ].join('\n'),
      whyItWorks:
        'Clear behavioral rules and honest domain boundaries keep the bot trustworthy and dependable over dozens of conversations.',
    });
  }

  if (state.userContext.trim()) {
    sections.push({
      id: 'user_context',
      label: 'Persistent User Context',
      category: 'format',
      content: `Keep this personal context in mind for every session unless told otherwise:\n${state.userContext.trim()}`,
      whyItWorks:
        'Embedding your real-world situation saves you from re-explaining your background at the start of every single chat.',
    });
  }

  if (state.includeStarterProtocol && depth !== 'quick') {
    sections.push({
      id: 'kickoff_protocol',
      label: 'First-Turn Intake Protocol',
      category: 'format',
      content: `When starting a fresh conversation or ambiguous task, briefly ask 1–2 high-leverage clarifying questions before lecturing (e.g., "${sme.sampleStarterQuestion}").`,
      whyItWorks:
        'Teaching the bot to ask smart intake questions first mimics how real world-class consultants work.',
    });
  }

  const finalPrompt = formatSectionsForTool(sections, tool, 'sme');
  const checks: StrengthCheck[] = [
    { label: 'Vetted SME Persona', met: true, hint: 'Expert identity loaded' },
    { label: 'Tone & Pushback Tuned', met: Boolean(state.tone && state.pushback), hint: 'Calibrate pushback and style' },
    { label: 'Personal Context Added', met: state.userContext.trim().length >= 12, hint: 'Add 1–2 sentences about your situation' },
    { label: 'Intake Protocol Active', met: state.includeStarterProtocol, hint: 'Enable first-turn clarifying questions' },
  ];

  return {
    finalPrompt,
    sections,
    warnings: [],
    strengthScore: Math.round((checks.filter((c) => c.met).length / checks.length) * 100),
    strengthChecks: checks,
    estimatedTokens: estimateTokens(finalPrompt),
    exportFilename: `${sme.id}_SYSTEM_PROMPT.md`,
  };
}
