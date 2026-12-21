export type StudioId = 'media' | 'ui' | 'engineering' | 'templates' | 'sme';

export type AppViewMode = 'guided' | 'workbench';

export type PromptDepth = 'quick' | 'balanced' | 'exhaustive';

export type MediaMode = 'photo' | 'video';

export type TargetToolId =
  | 'universal'
  | 'midjourney'
  | 'flux_imagen'
  | 'veo_sora'
  | 'claude_xml'
  | 'cursor_rules'
  | 'chatgpt'
  | 'gemini';

export interface BaseTile {
  id: string;
  label: string;
  shortDesc: string;
  laymanAnalogy: string;
  promptFragment: string;
  exhaustiveFragment?: string;
  image?: string;
  badge?: string;
  meta?: Record<string, string>;
}

export interface MediaState {
  mode: MediaMode;
  subject: string;
  setting: string;
  aspectRatio: string;
  style: string;
  theme: string;
  angle: string;
  composition: string;
  lighting: string;
  atmosphere: string;
  lens: string;
  colorGrade: string;
  texture: string;
  videoMotion: string;
  videoPacing: string;
  videoIntensity: string;
  videoDuration: string;
  videoAudio: string;
  negatives: string[];
  customNegative: string;
}

export interface UiState {
  appIdea: string;
  device: string;
  aesthetic: string;
  layout: string;
  palette: string;
  typography: string;
  density: string;
  motion: string;
  polishRules: string[];
}

export interface EngineeringState {
  projectGoal: string;
  coreFeatures: string;
  experienceMode: 'vibe' | 'lead';
  stack: string;
  architecture: string;
  database: string;
  security: string[];
  testing: string[];
  rules: string[];
}

export interface TemplateField {
  key: string;
  label: string;
  placeholder: string;
  examples: string[];
  multiline?: boolean;
}

export interface PromptTemplate {
  id: string;
  category: 'Writing' | 'Strategy' | 'Learning' | 'Career & Life' | 'Research';
  title: string;
  subtitle: string;
  laymanAnalogy: string;
  fields: TemplateField[];
  roleInstruction: string;
  buildBody: (values: Record<string, string>, depth: PromptDepth) => string;
  outputContract: string;
}

export interface TemplatesState {
  selectedTemplateId: string;
  fieldValues: Record<string, string>;
  tone: string;
  audience: string;
  outputFormat: string;
  antiFluff: boolean;
}

export interface SmePersona {
  id: string;
  name: string;
  domain: string;
  tagline: string;
  laymanAnalogy: string;
  avatarCode: string;
  accentHue: string;
  identityPrompt: string;
  coreFrameworks: string[];
  operatingPrinciples: string[];
  defaultBoundaries: string[];
  sampleStarterQuestion: string;
}

export interface SmeState {
  selectedSmeId: string;
  tone: 'direct' | 'warm' | 'socratic' | 'executive';
  pushback: 'supportive' | 'balanced' | 'redteam';
  jargon: 'layman' | 'guided' | 'native';
  userContext: string;
  includeStarterProtocol: boolean;
}

export interface PromptSection {
  id: string;
  label: string;
  category: 'intent' | 'visual' | 'structure' | 'guardrail' | 'format';
  content: string;
  whyItWorks: string;
}

export interface GuardrailWarning {
  id: string;
  severity: 'warn' | 'tip';
  title: string;
  explanation: string;
  fixLabel?: string;
  fixActionId?: string;
}

export interface StrengthCheck {
  label: string;
  met: boolean;
  hint: string;
}

export interface ForgedPromptResult {
  finalPrompt: string;
  sections: PromptSection[];
  warnings: GuardrailWarning[];
  strengthScore: number;
  strengthChecks: StrengthCheck[];
  estimatedTokens: number;
  exportFilename: string;
}

export interface VaultItem {
  id: string;
  title: string;
  studio: StudioId;
  combinedFullStack?: boolean;
  targetTool: TargetToolId;
  depth: PromptDepth;
  promptText: string;
  createdAt: string;
  tags: string[];
  snapshot: {
    media?: MediaState;
    ui?: UiState;
    engineering?: EngineeringState;
    templates?: TemplatesState;
    sme?: SmeState;
  };
}

export interface StarterRecipe {
  id: string;
  studio: StudioId;
  title: string;
  subtitle: string;
  badge: string;
  apply: () => Partial<{
    media: Partial<MediaState>;
    ui: Partial<UiState>;
    engineering: Partial<EngineeringState>;
    templates: Partial<TemplatesState>;
    sme: Partial<SmeState>;
  }>;
}
