import type { PromptTemplate, TemplatesState } from '../types/promptforge';

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'difficult_email',
    category: 'Writing',
    title: 'High-Stakes Email & Negotiation',
    subtitle: 'Firm, warm, clear message for tough conversations',
    laymanAnalogy: 'Turns nervous rambling into a calm, respected email that gets what you need without burning bridges.',
    roleInstruction: 'Act as an executive communications strategist and principled negotiation advisor.',
    fields: [
      {
        key: 'recipient',
        label: 'Who are you writing to?',
        placeholder: 'e.g. My landlord, a freelance client, my manager',
        examples: ['My landlord', 'A late-paying client', 'My hiring manager'],
      },
      {
        key: 'goal',
        label: 'What exact outcome do you want?',
        placeholder: 'e.g. Keep my rent flat for a 12-month renewal',
        examples: [
          'Keep rent flat on a 12-month lease renewal',
          'Push back a deadline by 5 business days without losing trust',
          'Negotiate a 12% higher starting salary offer',
        ],
      },
      {
        key: 'leverage',
        label: 'Key facts or leverage in your favor',
        placeholder: 'e.g. Never missed a payment in 3 years, similar apartments nearby cost less',
        examples: [
          '3 years of on-time payments, zero maintenance complaints, comparable units nearby are $150 less',
          'Delivered 2 major launches early this quarter and have competing interview interest',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Draft a clear, high-trust message to ${v.recipient || '[recipient]'} aimed at achieving this outcome: ${v.goal || '[desired outcome]'}.\n\nKey supporting facts to weave in naturally (without sounding defensive): ${v.leverage || '[key supporting context]'}.\n\n${
        depth === 'exhaustive'
          ? 'Provide TWO versions: (1) Warm & Collaborative, and (2) Direct & Firm. Then list the top 2 likely pushbacks they might reply with and give a 2-sentence response script for each.'
          : depth === 'balanced'
          ? 'Keep it concise (under 180 words), lead with mutual value, include one clear specific ask, and end with an easy next step.'
          : 'Write one crisp, ready-to-send message under 130 words with a clear subject line.'
      }`,
    outputContract: 'Deliver a clear Subject Line, the ready-to-send message body, and a 2-bullet note explaining why the framing works.',
  },
  {
    id: 'exec_memo',
    category: 'Writing',
    title: '1-Page Executive Proposal Memo',
    subtitle: 'Amazon-style crisp pitch that gets fast yeses',
    laymanAnalogy: 'Packages your idea so busy decision-makers grasp the problem, payoff, and ask in 90 seconds flat.',
    roleInstruction: 'Act as a chief of staff skilled in Amazon-style 6-pager and 1-page decision memos.',
    fields: [
      {
        key: 'proposal',
        label: 'What are you proposing?',
        placeholder: 'e.g. Launch a 4-day summer workweek pilot for the design team',
        examples: [
          'Switch our customer onboarding from manual calls to an interactive self-serve flow',
          'Approve a $15k budget to automate weekly compliance reporting',
        ],
      },
      {
        key: 'pain',
        label: 'What problem does it solve right now?',
        placeholder: 'e.g. Team spends 14 hours/week copying spreadsheet rows by hand',
        examples: [
          'Support reps spend 12 hours/week answering the same 6 setup questions',
          'Customer drop-off is 42% in the first 48 hours after signup',
        ],
        multiline: true,
      },
      {
        key: 'ask',
        label: 'What specific decision or approval do you need?',
        placeholder: 'e.g. Greenlight a 30-day pilot starting next Monday',
        examples: ['Approve a 30-day pilot with 2 engineers', 'Sign off on $8,000 Q2 tooling budget'],
      },
    ],
    buildBody: (v, depth) =>
      `Write an executive 1-page decision memo proposing: ${v.proposal || '[proposal]'}.\nCurrent pain/cost of inaction: ${v.pain || '[problem]'}.\nExplicit decision requested: ${v.ask || '[decision needed]'}.\n\nStructure using: (1) TL;DR Decision Summary, (2) The Problem & Stakes, (3) Recommended Plan, (4) Risks & Mitigations${
        depth === 'exhaustive' ? ', (5) Alternatives Considered & Why Rejected, and (6) 30/60/90-Day Success Metrics' : ', and (5) Clear Next Step'
      }.`,
    outputContract: 'Use crisp scannable headings, concrete metrics placeholders where exact numbers are unknown (marked [INSERT METRIC]), and zero corporate buzzwords.',
  },
  {
    id: 'sop_playbook',
    category: 'Writing',
    title: 'Repeatable SOP / Step-by-Step Playbook',
    subtitle: 'Turn messy tribal knowledge into a clean checklist',
    laymanAnalogy: 'Converts "how I do this in my head" into a foolproof recipe any teammate or freelancer can follow.',
    roleInstruction: 'Act as an operations systems designer specializing in foolproof Standard Operating Procedures (SOPs).',
    fields: [
      {
        key: 'process',
        label: 'What process are you documenting?',
        placeholder: 'e.g. Publishing a weekly podcast episode from raw audio to YouTube',
        examples: [
          'Onboarding a brand-new freelance client from signed contract to kickoff',
          'Publishing a weekly newsletter and social clips',
        ],
      },
      {
        key: 'mistakes',
        label: 'Common mistakes or gotchas to prevent',
        placeholder: 'e.g. Forgetting to check audio loudness or broken links',
        examples: [
          'Forgetting invoice deposit before kickoff; missing folder permissions',
          'Broken links, uncropped thumbnails, wrong publish timezone',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Create a clear, zero-ambiguity Standard Operating Procedure (SOP) for: ${v.process || '[process]'}.\nCritical pitfalls to explicitly guard against: ${v.mistakes || '[common mistakes]'}.\n\nInclude: Prerequisites/Tools Needed, numbered actionable steps with clear verification checkpoints ("Done when..."), and a quick final QA checklist.${
        depth === 'exhaustive' ? ' Also include estimated time per phase, an escalation guide when a step fails, and a copyable handoff template.' : ''
      }`,
    outputContract: 'Format every step as an imperative verb + concrete output so a brand-new person can execute it accurately on day one.',
  },
  {
    id: 'premortem',
    category: 'Strategy',
    title: 'Pre-Mortem Risk & Blind-Spot Audit',
    subtitle: 'Spot how a plan could fail before you spend money',
    laymanAnalogy: 'Time-travels 6 months into the future, assumes your project flopped, and works backward to prevent every disaster today.',
    roleInstruction: 'Act as a sharp strategic risk analyst and experienced operator conducting a Gary Klein Pre-Mortem.',
    fields: [
      {
        key: 'plan',
        label: 'Describe your idea, launch, or big decision',
        placeholder: 'e.g. Opening a weekend pop-up matcha bar at our local farmers market',
        examples: [
          'Launching a $29/mo niche SaaS tool for independent plumbers',
          'Quitting my job in 6 months to run a boutique video editing agency',
        ],
        multiline: true,
      },
      {
        key: 'constraints',
        label: 'Budget, timeline, or key constraints',
        placeholder: 'e.g. $4,000 savings, 10 hours/week on evenings and weekends',
        examples: ['$5,000 budget, solo founder, 90 days to first revenue', '2-person team, strict 6-week launch window'],
      },
    ],
    buildBody: (v, depth) =>
      `Run a rigorous Pre-Mortem on this plan: ${v.plan || '[plan]'}.\nConstraints: ${v.constraints || '[constraints]'}.\n\nImagine it is 12 months from now and this initiative completely failed. Identify the most realistic, non-obvious failure modes across Market/Demand, Execution, Financial, and Human/Operational dimensions. For each failure mode, rate Likelihood (Low/Med/High), Early Warning Signal, and a concrete Preventive Action I can take THIS WEEK.${
        depth === 'exhaustive' ? ' Finish with a ranked Top-3 Kill-Switch Checklist of assumptions I should validate cheaply before committing full resources.' : ''
      }`,
    outputContract: 'Present as a sharp ranked table plus a concise "Do These 3 De-Risking Tests First" action box.',
  },
  {
    id: 'red_team',
    category: 'Strategy',
    title: 'Steelman & Red-Team My Idea',
    subtitle: 'Honest intellectual sparring without yes-man fluff',
    laymanAnalogy: 'Stops AI from blindly praising your idea—gives you both the strongest case FOR it and the sharpest critique AGAINST it.',
    roleInstruction: 'Act as an incisive, intellectually honest strategy partner who refuses flattery and tests ideas under pressure.',
    fields: [
      {
        key: 'thesis',
        label: 'What belief, strategy, or product idea do you want stress-tested?',
        placeholder: 'e.g. We should offer a free tier forever instead of a 14-day paid trial',
        examples: [
          'Should I bootstrap my software product or raise angel funding?',
          'Buying a duplex to live in one unit and rent the other vs. investing in index funds',
        ],
        multiline: true,
      },
      {
        key: 'context',
        label: 'Your situation and priorities',
        placeholder: 'e.g. Value peace of mind over hypergrowth, 18 months runway',
        examples: ['I have 12 months savings and want steady cash flow quickly', 'High risk tolerance, 5-year time horizon'],
      },
    ],
    buildBody: (v, depth) =>
      `Stress-test this thesis: ${v.thesis || '[idea or thesis]'}.\nMy personal context: ${v.context || '[context]'}.\n\nDeliver three distinct sections:\n1. **The Strongest Steelman (Best Case):** Upgrade my own argument to its most compelling form.\n2. **The Ruthless Red-Team (Smartest Skeptic):** Attack the weakest hidden assumptions, incentives, and second-order effects.\n3. **The Synthesis & Crux Question:** Identify the 1–2 decisive variables that determine the right answer for me.${
        depth === 'exhaustive' ? '\n4. **Cheap Reality Test:** Design a concrete 7-day experiment to test the biggest uncertainty.' : ''
      }`,
    outputContract: 'Be direct, specific, and balanced. Never default to empty "it depends" platitudes—state clear decision thresholds.',
  },
  {
    id: 'first_principles',
    category: 'Strategy',
    title: 'First-Principles Problem Breakdown',
    subtitle: 'Strip away convention and rebuild a smarter solution',
    laymanAnalogy: 'Takes a tangled problem down to its basic Lego bricks so you find simpler, cheaper, smarter ways to solve it.',
    roleInstruction: 'Act as a first-principles systems thinker and product strategist.',
    fields: [
      {
        key: 'problem',
        label: 'What expensive, slow, or stuck problem are you facing?',
        placeholder: 'e.g. Creating engaging short-form videos takes me 8 hours per video',
        examples: [
          'Finding my first 20 paying customers without spending $5,000 on ads',
          'Cutting household grocery spending by 30% without eating boring meals',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Deconstruct this problem from first principles: ${v.problem || '[problem]'}.\n\n1. List the 4–5 conventional assumptions people blindly accept about this problem.\n2. Identify the actual irreducible truths / constraints that genuinely cannot be ignored.\n3. Rebuild 3 unconventional, high-leverage solutions from the ground up—ranging from "1-Hour Zero-Cost Hack" to "Long-Term System Fix".${
        depth === 'exhaustive' ? '\n4. Score each solution on Effort, Time-to-Impact, and Risk, and outline a Day-1 execution plan for the winner.' : ''
      }`,
    outputContract: 'Keep insights concrete and grounded in reality—no vague motivational slogans.',
  },
  {
    id: 'feynman_explainer',
    category: 'Learning',
    title: 'Feynman Plain-English Explainer',
    subtitle: 'Understand any complex topic intuitively in 3 minutes',
    laymanAnalogy: 'Uses Nobel physicist Richard Feynman’s method: vivid everyday metaphors, zero intimidating jargon, instant clarity.',
    roleInstruction: 'Act as a master science & technology communicator using the Feynman Technique.',
    fields: [
      {
        key: 'topic',
        label: 'What confusing topic do you want to truly understand?',
        placeholder: 'e.g. How transformers/LLMs actually work, or how mortgage amortization works',
        examples: [
          'How DNS, servers, and APIs actually talk to each other',
          'How Roth IRA vs Traditional 401(k) taxes actually work',
          'How diffusion models turn random noise into photorealistic images',
        ],
      },
      {
        key: 'background',
        label: 'What do you already know (or your analogy world)?',
        placeholder: 'e.g. Total beginner; I love cooking and music analogies',
        examples: ['Complete beginner—use everyday cooking or travel analogies', 'I know basic spreadsheets but zero coding'],
      },
    ],
    buildBody: (v, depth) =>
      `Teach me "${v.topic || '[topic]'}" using the Feynman Technique.\nMy background: ${v.background || 'Curious beginner'}.\n\nFollow this exact progression:\n1. **The 2-Sentence Core Intuition** (no technical words allowed).\n2. **The Everyday Analogy** (map every moving part cleanly to something familiar, and honestly note where the analogy breaks down).\n3. **How It Actually Works Step-by-Step** (introduce real terminology gently, always tying back to the analogy).\n4. **3 Quick "Check My Understanding" Questions** so I can test if it really clicked.${
        depth === 'exhaustive' ? '\n5. **Common Misconceptions** that even intermediate people get wrong.' : ''
      }`,
    outputContract: 'Warm, crystal-clear, zero condescension. Define every technical term the first time it appears.',
  },
  {
    id: 'study_roadmap',
    category: 'Learning',
    title: 'Custom 30-Day Mastery Roadmap',
    subtitle: 'Practical hands-on learning plan with real mini-projects',
    laymanAnalogy: 'Replaces endless random YouTube tutorials with a focused 4-week workout plan that actually builds real skill.',
    roleInstruction: 'Act as an elite curriculum designer focused on deliberate practice and project-based mastery.',
    fields: [
      {
        key: 'skill',
        label: 'What skill do you want to learn?',
        placeholder: 'e.g. Color grading video in DaVinci Resolve, or Python automation',
        examples: [
          'Building interactive web apps with React & TypeScript',
          'Conversational Spanish for a trip to Mexico City',
          'Portrait photography and manual camera exposure',
        ],
      },
      {
        key: 'time',
        label: 'How much time can you realistically spend?',
        placeholder: 'e.g. 45 minutes a day, 5 days a week',
        examples: ['30 minutes every morning before work', '5 hours total across weekends'],
      },
    ],
    buildBody: (v, depth) =>
      `Design a realistic, hands-on 30-day learning roadmap to build genuine proficiency in: ${v.skill || '[skill]'}.\nAvailable time budget: ${v.time || '45 minutes/day'}.\n\nFollow the 80/20 rule: focus on the 20% of concepts that unlock 80% of real-world capability. Break into 4 weekly sprints—each week must have (a) Core Concept Focus, (b) Concrete Practice Drills, and (c) One Small Tangible Deliverable I create myself (not just passive watching).${
        depth === 'exhaustive' ? ' Include a "Tutorial Hell Avoidance Rule", recommended free practice exercises, and a Week-4 Capstone challenge.' : ''
      }`,
    outputContract: 'Make every week actionable and time-boxed so I know exactly what to do on Day 1.',
  },
  {
    id: 'resume_rewrite',
    category: 'Career & Life',
    title: 'Resume Bullet Impact Rewriter',
    subtitle: 'Turn dull job duties into quantified accomplishments',
    laymanAnalogy: 'Transforms "responsible for managing emails" into crisp, hiring-manager-ready impact statements without inventing fake facts.',
    roleInstruction: 'Act as an executive career coach and former hiring bar-raiser who writes crisp, truthful, ATS-friendly resumes.',
    fields: [
      {
        key: 'targetRole',
        label: 'Target role or industry',
        placeholder: 'e.g. Senior Customer Success Manager in B2B SaaS',
        examples: ['Product Manager at a fintech startup', 'Operations Lead in healthcare'],
      },
      {
        key: 'rawBullets',
        label: 'Paste your rough duties or accomplishments',
        placeholder: 'e.g. Handled customer tickets, trained 3 new hires, built an Excel tracker for renewals',
        examples: [
          'Managed 40 client accounts, built a spreadsheet to catch churn risk early, ran weekly training calls for new reps',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Rewrite my raw experience into sharp, high-impact resume bullets tailored for: ${v.targetRole || '[target role]'}.\n\nRaw input:\n${v.rawBullets || '[paste rough bullets]'}\n\nRules:\n- Use strong action verbs + concrete scope + measurable outcome (XYZ formula).\n- NEVER fabricate numbers I didn't give you—instead, insert clean brackets like [X%] or [$Y] and list 3 quick questions at the bottom to help me uncover real metrics.\n${
        depth === 'exhaustive' ? '- Provide a primary crisp version plus a punchier 1-line compact version for each bullet, and identify top missing keywords for this role.' : '- Keep each bullet under 2 lines and effortlessly scannable.'
      }`,
    outputContract: 'Show Before -> After comparisons plus a short "Metrics Discovery Questions" section.',
  },
  {
    id: 'contract_decoder',
    category: 'Career & Life',
    title: 'Plain-English Contract / Lease Decoder',
    subtitle: 'Spot hidden fees, auto-renewals & red flags fast',
    laymanAnalogy: 'Translates scary wall-of-text legalese into a friendly checklist of what you’re agreeing to and what to question.',
    roleInstruction: 'Act as a sharp plain-English document analyst helping a non-lawyer understand practical terms and potential red flags (always noting this is educational analysis, not formal legal advice).',
    fields: [
      {
        key: 'docType',
        label: 'What kind of document is this?',
        placeholder: 'e.g. Apartment lease, freelance MSA, job offer equity agreement',
        examples: ['12-month residential apartment lease', 'Freelance contractor agreement', 'SaaS vendor annual contract'],
      },
      {
        key: 'excerpt',
        label: 'Paste the clauses or full text to analyze',
        placeholder: 'Paste confusing clauses here (remove private SSNs/bank numbers first)...',
        examples: [
          'This agreement automatically renews for successive 12-month periods unless written notice is received 90 days prior; Contractor assigns all worldwide IP including pre-existing tools...',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Analyze this ${v.docType || 'agreement'} in crystal-clear everyday English:\n\n"""\n${v.excerpt || '[paste contract clauses]'}\n"""\n\nDeliver:\n1. **Plain-English Summary** (what each key clause actually means in real life).\n2. **Red Flags & Gotchas** (auto-renewals, hidden fees, broad IP grabs, one-sided liability, tough exit clauses) ranked by severity.\n3. **Polite Negotiation Questions** I can send back to clarify or soften the riskiest terms.${
        depth === 'exhaustive' ? '\n4. **Suggested Redline Phrasing** (plain-English alternative wording to propose).' : ''
      }`,
    outputContract: 'Group findings clearly into Standard / Worth Clarifying / Major Red Flag, and include a brief educational-not-legal-advice disclaimer.',
  },
  {
    id: 'travel_architect',
    category: 'Career & Life',
    title: 'Anti-Tourist-Trap Trip Architect',
    subtitle: 'Realistic, geographically smart itinerary with pacing',
    laymanAnalogy: 'Plans a trip like a well-traveled local friend—groups neighborhoods smartly and leaves breathing room instead of cramming 12 rushed stops a day.',
    roleInstruction: 'Act as a seasoned local travel curator who designs realistic, geographically logical, deeply memorable itineraries.',
    fields: [
      {
        key: 'destination',
        label: 'Where and how many days?',
        placeholder: 'e.g. Kyoto & Osaka for 6 days in October',
        examples: ['Lisbon & Sintra for 5 days in May', 'Pacific Northwest road trip for 7 days'],
      },
      {
        key: 'vibe',
        label: 'Travel style, group & non-negotiables',
        placeholder: 'e.g. Couple, love specialty coffee, architecture, street food; hate rushing before 9am',
        examples: [
          'Two adults, love neighborhood food markets, scenic walks, bookstores, relaxed mornings, mid-range budget',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Design a realistic, geographically clustered itinerary for: ${v.destination || '[destination & duration]'}.\nTravelers & preferences: ${v.vibe || '[vibe and pace]'}.\n\nRules:\n- Group each day by adjacent neighborhoods to minimize transit backtracking.\n- Cap each day to 1 anchor highlight + 2 flexible neighborhood gems + deliberate unscheduled breathing time.\n- Flag specific tourist traps to skip and suggest better authentic local alternatives.\n${
        depth === 'exhaustive' ? '- Include transit tips, advance booking deadlines, rainy-day swap options, and a realistic daily budget estimate.' : ''
      }`,
    outputContract: 'Format day-by-day (Morning / Midday / Evening) with brief local insider tips.',
  },
  {
    id: 'meeting_action',
    category: 'Research',
    title: 'Messy Notes -> Decisions & Action Plan',
    subtitle: 'Distill raw transcripts into crisp owners & next steps',
    laymanAnalogy: 'Turns a chaotic 45-minute meeting transcript or voice dump into a clean 1-minute recap everyone actually reads.',
    roleInstruction: 'Act as a sharp chief-of-staff synthesizer who extracts signal, decisions, owners, and open risks from raw notes.',
    fields: [
      {
        key: 'rawNotes',
        label: 'Paste raw meeting transcript, bullet dump, or voice notes',
        placeholder: 'Paste messy notes here...',
        examples: [
          'Alex said launch could slip if Stripe webhook testing takes longer; Maya offered to handle onboarding copy by Thursday; we agreed to cut dark mode from v1 and revisit after beta...',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Distill these raw notes into a crystal-clear executive recap:\n\n"""\n${v.rawNotes || '[paste notes or transcript]'}\n"""\n\nExtract cleanly:\n1. **Key Decisions Made** (only firm agreements, not idle ideas).\n2. **Action Items Table** (Task | Owner | Due Date | Definition of Done — flag "[UNASSIGNED]" if no owner was named!).\n3. **Open Questions & Blockers** that still need resolution.\n${
        depth === 'exhaustive' ? '4. **Ready-to-Paste Follow-Up Slack/Email Recap** (under 120 words).' : ''
      }`,
    outputContract: 'Be ruthless about separating confirmed decisions from open discussion. Never invent commitments that were not in the notes.',
  },
  {
    id: 'pros_cons_matrix',
    category: 'Research',
    title: 'Unbiased Decision & Comparison Matrix',
    subtitle: 'Compare tools, cities, or big purchases objectively',
    laymanAnalogy: 'Cuts through marketing hype and weighted affiliate reviews to compare your real options side by side against what YOU care about.',
    roleInstruction: 'Act as an objective consumer and technical decision analyst who surfaces genuine tradeoffs rather than generic marketing copy.',
    fields: [
      {
        key: 'options',
        label: 'What options are you deciding between?',
        placeholder: 'e.g. MacBook Air M4 vs ThinkPad X1 Carbon vs Framework 13',
        examples: [
          'Notion vs Obsidian vs Apple Notes for personal knowledge',
          'Shopify vs Squarespace vs custom site for a small ceramics shop',
        ],
      },
      {
        key: 'priorities',
        label: 'What matters most to you (and dealbreakers)?',
        placeholder: 'e.g. Offline access, low monthly fees, zero lock-in, easy mobile capture',
        examples: [
          'Must work offline, under $15/mo, easy for non-technical teammate to edit',
          'Battery life > 12 hours, lightweight for travel, repairable long-term',
        ],
        multiline: true,
      },
    ],
    buildBody: (v, depth) =>
      `Build an objective, weighted comparison of: ${v.options || '[options]'}.\nMy priorities and dealbreakers: ${v.priorities || '[priorities]'}.\n\nDeliver:\n1. **Side-by-Side Tradeoff Matrix** scoring each option against my exact priorities (including hidden costs or lock-in risks).\n2. **"Who Should Pick Which"** — crisp 1-sentence buyer profiles for every option.\n3. **Clear Recommendation for Me** with honest caveats on what I'd be giving up.${
        depth === 'exhaustive' ? '\n4. **Smart Alternative** I may have overlooked if none of these fit cleanly.' : ''
      }`,
    outputContract: 'Use a clean Markdown comparison table followed by a decisive, plain-English verdict.',
  },
];

export const TEMPLATE_TONES = [
  { id: 'crisp_human', label: 'Crisp & Human', desc: 'Natural, clear, zero robotic AI voice' },
  { id: 'warm_collaborative', label: 'Warm & Encouraging', desc: 'Friendly, empathetic, easygoing' },
  { id: 'executive_direct', label: 'Executive Direct', desc: 'Concise, bottom-line-up-front' },
  { id: 'analytical', label: 'Rigorous & Analytical', desc: 'Measured, evidence-focused, precise' },
];

export const TEMPLATE_AUDIENCES = [
  { id: 'general', label: 'Everyday / General', desc: 'Accessible to anyone, zero jargon' },
  { id: 'exec', label: 'Busy Decision-Maker', desc: 'Skimmable in 60 seconds, outcome-first' },
  { id: 'expert', label: 'Domain Peer / Pro', desc: 'Skips basics, dives straight into nuance' },
  { id: 'beginner', label: 'Complete Beginner', desc: 'Step-by-step with warm analogies' },
];

export const TEMPLATE_FORMATS = [
  { id: 'structured_md', label: 'Structured Headings & Bullets' },
  { id: 'table_action', label: 'Comparison Table + Action Plan' },
  { id: 'step_by_step', label: 'Numbered Step-by-Step Guide' },
  { id: 'copy_ready', label: 'Ready-to-Send Prose (No Meta)' },
];

export const DEFAULT_TEMPLATES_STATE: TemplatesState = {
  selectedTemplateId: 'difficult_email',
  fieldValues: {
    recipient: 'My landlord',
    goal: 'Keep rent flat on a 12-month lease renewal',
    leverage: '3 years of on-time payments, zero maintenance complaints, comparable units nearby are $150 less',
  },
  tone: 'crisp_human',
  audience: 'general',
  outputFormat: 'structured_md',
  antiFluff: true,
};
