import type {
  EngineeringState,
  MediaState,
  SmeState,
  StudioId,
  TemplatesState,
  UiState,
} from '../types/promptforge';

export interface KickstartResult {
  studio: StudioId;
  summary: string;
  bridgeFullStack?: boolean;
  mediaPatch?: Partial<MediaState>;
  uiPatch?: Partial<UiState>;
  engineeringPatch?: Partial<EngineeringState>;
  templatesPatch?: Partial<TemplatesState>;
  smePatch?: Partial<SmeState>;
}

/**
 * Pure offline heuristic matcher that translates a layman's plain-English rough idea
 * into a pre-configured studio & smart starter tile selections.
 */
export function matchRoughIdea(rawInput: string): KickstartResult {
  const q = rawInput.trim();
  const low = q.toLowerCase();

  const isVideo = /\b(video|film|clip|reel|drone|slow[- ]?mo|commercial|trailer|cinematic shot|veo|sora|runway)\b/.test(low);
  const isImage = /\b(photo|image|picture|portrait|poster|logo|illustration|painting|anime|clay|render|midjourney|wallpaper|art|scene|street)\b/.test(low);
  const isBot = /\b(bot|persona|coach|tutor|mentor|advisor|expert|gpt|gem|custom instructions|system prompt|act as)\b/.test(low);
  const isCode = /\b(code|backend|api|database|python|rust|golang|postgres|sqlite|cli|microservice|security|auth|full[- ]?stack|software|engineer)\b/.test(low);
  const isUi = /\b(ui|ux|design|app|website|dashboard|landing page|interface|mobile app|saas|tracker|portfolio|screen)\b/.test(low);
  const isTemplate = /\b(email|negotiate|rent|resume|contract|lease|trip|travel|itinerary|memo|meeting|notes|learn|study|explain|pros and cons|compare|sop|playbook|pre[- ]?mortem|red[- ]?team)\b/.test(low);

  // 1. Image or Video
  if (isVideo || isImage) {
    const patch: Partial<MediaState> = {
      mode: isVideo ? 'video' : 'photo',
      subject: q,
      setting: '',
    };
    if (/cyberpunk|neon|tokyo|blade runner|futuristic|rain/.test(low)) {
      patch.style = 'cyberpunk';
      patch.lighting = 'neon';
      patch.colorGrade = 'teal_orange';
    } else if (/anime|ghibli|watercolor|manga/.test(low)) {
      patch.style = 'anime';
      patch.lighting = 'golden';
      patch.colorGrade = 'pastel';
    } else if (/clay|stop[- ]?motion|miniature|diorama|toy/.test(low)) {
      patch.style = 'clay';
      patch.lens = 'tiltshift';
    } else if (/architect|house|interior|cabin|building/.test(low)) {
      patch.style = 'arch';
      patch.angle = 'wide';
    } else if (/oil|painting|canvas|classical/.test(low)) {
      patch.style = 'oil';
    } else if (/vector|poster|flat|illustration|icon/.test(low)) {
      patch.style = 'vector';
    } else if (/vintage|35mm|film|retro|nostalgic/.test(low)) {
      patch.style = '35mm';
      patch.colorGrade = 'warm';
    }

    if (/noir|black and white|b&w|monochrome|shadow/.test(low)) {
      patch.lighting = 'noir';
      patch.colorGrade = 'mono';
    } else if (/sunset|golden|warm/.test(low)) {
      patch.lighting = 'golden';
    } else if (/product|studio|clean/.test(low)) {
      patch.lighting = 'studio';
    }

    if (/drone|aerial|top[- ]?down|bird/.test(low)) {
      patch.angle = 'aerial';
      if (isVideo) patch.videoMotion = 'fpv';
    } else if (/macro|close[- ]?up|tiny|droplet/.test(low)) {
      patch.angle = 'macro';
    } else if (/vertical|reel|tiktok|phone/.test(low)) {
      patch.aspectRatio = '9:16';
    } else if (/wide|cinema|epic|movie/.test(low)) {
      patch.aspectRatio = '21:9';
    }

    if (isVideo) {
      if (/slow[- ]?mo|slow motion|120fps/.test(low)) patch.videoPacing = 'slowmo';
      else if (/time[- ]?lapse|hyperlapse/.test(low)) patch.videoPacing = 'hyperlapse';
      else if (/loop|seamless|ambient/.test(low)) patch.videoPacing = 'loop';

      if (/orbit|circle|360/.test(low)) patch.videoMotion = 'orbit';
      else if (/crane|reveal|rise/.test(low)) patch.videoMotion = 'crane';
      else if (/handheld|doc|documentary/.test(low)) patch.videoMotion = 'handheld';
    }

    return {
      studio: 'media',
      summary: `Pre-loaded ${isVideo ? 'Video' : 'Photo'} Studio tiles tuned to your scene.`,
      mediaPatch: patch,
    };
  }

  // 2. SME Bot Persona
  if (isBot) {
    let smeId = 'product_designer';
    if (/security|hack|pentest|owasp/.test(low)) smeId = 'security_architect';
    else if (/cfo|finance|pricing|money|profit/.test(low)) smeId = 'startup_cfo';
    else if (/contract|legal|lease/.test(low)) smeId = 'contract_analyst';
    else if (/writ|edit|essay|speech/.test(low)) smeId = 'writing_coach';
    else if (/film|cinema|camera|video/.test(low)) smeId = 'cinematographer';
    else if (/math|science|tutor|study|physics/.test(low)) smeId = 'socratic_tutor';
    else if (/market|growth|launch|position/.test(low)) smeId = 'growth_strategist';
    else if (/fit|workout|gym|nutrition|health/.test(low)) smeId = 'fitness_coach';
    else if (/productiv|focus|habit|adhd|procrastin/.test(low)) smeId = 'productivity_architect';

    return {
      studio: 'sme',
      summary: 'Matched the closest Subject Matter Expert persona and injected your context.',
      smePatch: { selectedSmeId: smeId, userContext: q },
    };
  }

  // 3. Combined UI + Engineering or standalone UI/Engineering
  if (isUi || isCode) {
    const uiPatch: Partial<UiState> = { appIdea: q };
    const engPatch: Partial<EngineeringState> = { projectGoal: q };

    if (/mobile|ios|iphone|phone/.test(low)) uiPatch.device = 'mobile_app';
    else if (/landing|marketing|portfolio/.test(low)) {
      uiPatch.device = 'landing_page';
      uiPatch.layout = 'hero_editorial';
    }
    if (/light|paper|warm|minimal|editorial|calm|wellness|journal/.test(low)) {
      uiPatch.aesthetic = 'warm_editorial';
      uiPatch.palette = 'paper_terracotta';
    } else if (/bento|dashboard|fintech|finance/.test(low)) {
      uiPatch.aesthetic = 'bento_modular';
      uiPatch.layout = 'bento_dashboard';
      uiPatch.palette = 'slate_emerald';
    } else if (/brutal|bold|retro/.test(low)) {
      uiPatch.aesthetic = 'neo_brutal';
    }

    if (/python|fastapi|ai/.test(low)) engPatch.stack = 'python_fastapi';
    else if (/rust|cli/.test(low)) {
      engPatch.stack = 'rust_systems';
      engPatch.architecture = 'cli_pipeline';
      engPatch.database = 'none_stateless';
    } else if (/go|golang/.test(low)) engPatch.stack = 'go_service';
    else if (/next\.?js|saas|startup/.test(low)) {
      engPatch.stack = 'ts_nextjs';
      engPatch.architecture = 'clean_monolith';
      engPatch.database = 'postgres';
    }

    if (isUi && isCode) {
      return {
        studio: 'engineering',
        bridgeFullStack: true,
        summary: 'Pre-loaded both UI Design + Engineering Systems and enabled the Full-Stack Bridge.',
        uiPatch,
        engineeringPatch: engPatch,
      };
    }

    if (isCode && !isUi) {
      return {
        studio: 'engineering',
        summary: 'Configured Engineering Systems stack & architecture for your project.',
        engineeringPatch: engPatch,
      };
    }

    return {
      studio: 'ui',
      summary: 'Pre-loaded Visual UI Design tiles matching your product vibe.',
      uiPatch,
    };
  }

  // 4. General Templates
  let tplId = 'first_principles';
  const fieldValues: Record<string, string> = {};
  if (/email|negotiate|rent|salary|landlord|boss|client/.test(low)) {
    tplId = 'difficult_email';
    fieldValues.goal = q;
  } else if (/memo|proposal|pitch/.test(low)) {
    tplId = 'exec_memo';
    fieldValues.proposal = q;
  } else if (/sop|playbook|checklist|process/.test(low)) {
    tplId = 'sop_playbook';
    fieldValues.process = q;
  } else if (/pre[- ]?mortem|risk|fail/.test(low)) {
    tplId = 'premortem';
    fieldValues.plan = q;
  } else if (/red[- ]?team|steelman|debate|critique/.test(low)) {
    tplId = 'red_team';
    fieldValues.thesis = q;
  } else if (/explain|understand|feynman|how does/.test(low)) {
    tplId = 'feynman_explainer';
    fieldValues.topic = q;
  } else if (/learn|study|30[- ]?day|roadmap|master/.test(low)) {
    tplId = 'study_roadmap';
    fieldValues.skill = q;
  } else if (/resume|cv|job|bullet/.test(low)) {
    tplId = 'resume_rewrite';
    fieldValues.rawBullets = q;
  } else if (/contract|lease|legal|clause/.test(low)) {
    tplId = 'contract_decoder';
    fieldValues.excerpt = q;
  } else if (/trip|travel|itinerary|vacation/.test(low)) {
    tplId = 'travel_architect';
    fieldValues.destination = q;
  } else if (/meeting|notes|transcript|recap/.test(low)) {
    tplId = 'meeting_action';
    fieldValues.rawNotes = q;
  } else if (/compare|vs\.?|versus|pros and cons|decide/.test(low)) {
    tplId = 'pros_cons_matrix';
    fieldValues.options = q;
  } else {
    fieldValues.problem = q;
  }

  return {
    studio: 'templates',
    summary: isTemplate
      ? 'Matched a structured high-leverage prompt framework to your goal.'
      : 'Loaded a structured First-Principles framework to unpack your idea clearly.',
    templatesPatch: { selectedTemplateId: tplId, fieldValues },
  };
}
