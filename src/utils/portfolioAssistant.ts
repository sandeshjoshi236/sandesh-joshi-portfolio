import {
  CONTACT_INFO,
  PORTFOLIO_BUILDS,
  PROCESS_STEPS,
  SERVICES_LIST,
  SKILL_GROUPS,
  type PortfolioBuild,
} from '../data/portfolioData';

export interface AssistantHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'am',
  'was',
  'were',
  'be',
  'been',
  'do',
  'does',
  'did',
  'can',
  'could',
  'would',
  'should',
  'will',
  'to',
  'of',
  'in',
  'on',
  'at',
  'for',
  'from',
  'with',
  'by',
  'and',
  'or',
  'but',
  'if',
  'as',
  'it',
  'this',
  'that',
  'i',
  'me',
  'my',
  'you',
  'your',
  'he',
  'him',
  'his',
  'sandesh',
  'joshi',
  'please',
  'tell',
  'about',
  'what',
  'which',
  'give',
  'show',
  'have',
  'has',
  'had',
  'get',
]);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((token) => token.length > 0 && !STOP_WORDS.has(token));
}

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

function matchesKeyword(tokens: string[], normalized: string, keywords: string[]): number {
  let score = 0;
  for (const rawKw of keywords) {
    const kw = normalize(rawKw);
    if (!kw) continue;
    if (kw.includes(' ')) {
      if (normalized.includes(kw)) {
        score += 3;
      }
      continue;
    }
    for (const token of tokens) {
      if (token === kw) {
        score += 2.5;
        break;
      }
      if (token.length >= 4 && kw.length >= 4 && (token.includes(kw) || kw.includes(token))) {
        score += 1.6;
        break;
      }
      const maxDist = kw.length >= 6 ? 2 : 1;
      if (token.length >= 4 && kw.length >= 4 && editDistance(token, kw) <= maxDist) {
        score += 1.4;
        break;
      }
    }
  }
  return score;
}

const PROJECT_KEYWORDS: Record<string, string[]> = {
  'vyayamshala-gym': [
    'vyayamshala',
    'gym',
    'fitness',
    'workout',
    'bmi',
    'membership',
    'club',
    'trainer',
    'coach',
    'protein',
  ],
  'collector-market': [
    'cr7',
    'ronaldo',
    'collector',
    'collectors',
    'market',
    'marketplace',
    'memorabilia',
    'cards',
    'jersey',
    'store',
    'ecommerce',
    'shop',
    'bid',
  ],
  'gaming-arena': [
    'gaming',
    'game',
    'esports',
    'tournament',
    'bracket',
    'squad',
    'manish',
    'leaderboard',
    'match',
  ],
  'unisex-saloon': [
    'saloon',
    'salon',
    'makeup',
    'bridal',
    'hair',
    'grooming',
    'beauty',
    'booking',
    'appointment',
    'stylist',
    'barber',
  ],
  'pixel-perfect-canvas': [
    'pixel',
    'canvas',
    'grid',
    'snap',
    'layout',
    'spacing',
    'alignment',
    'design tool',
  ],
};

function formatProjectReply(build: PortfolioBuild): string {
  return [
    `${build.title} (${build.industry}, ${build.year})`,
    build.summary,
    `Tech stack: ${build.stack.join(', ')}`,
    `Highlights: ${build.highlights.join(' · ')}`,
    `Live site: ${build.liveUrl}`,
  ].join('\n');
}

function formatAllProjectsReply(): string {
  const lines = PORTFOLIO_BUILDS.map(
    (b, idx) => `${idx + 1}. ${b.title} — ${b.shortLabel}\n${b.liveUrl}`,
  );
  return `Sandesh has built 5 live web projects:\n\n${lines.join('\n\n')}\n\nAsk me about any project by name for details, highlights, and tech stack!`;
}

function formatServicesReply(): string {
  const lines = SERVICES_LIST.map((s) => `${s.number}. ${s.title} — ${s.description}`);
  return `Sandesh offers 5 web development services:\n\n${lines.join('\n\n')}\n\nWant to discuss a project? Message him on WhatsApp (${CONTACT_INFO.whatsappDisplay}) or email ${CONTACT_INFO.email}.`;
}

function formatSkillsReply(): string {
  const lines = SKILL_GROUPS.map(
    (group) =>
      `${group.category}: ${group.tools.map((t) => `${t.name} (${t.detail})`).join(', ')}.`,
  );
  return `Here are the core tools and technologies Sandesh works with:\n\n${lines.join('\n\n')}`;
}

function formatProcessReply(): string {
  const lines = PROCESS_STEPS.map((p) => `${p.step}. ${p.title} — ${p.summary}`);
  return `Sandesh follows a clear 4-step workflow:\n\n${lines.join('\n\n')}`;
}

function formatContactReply(): string {
  return [
    'You can reach Sandesh directly through any of these verified channels:',
    `Email: ${CONTACT_INFO.email}`,
    `WhatsApp: ${CONTACT_INFO.whatsappDisplay}`,
    `Instagram: ${CONTACT_INFO.instagramUrl}`,
    `Facebook: ${CONTACT_INFO.facebookUrl}`,
    'He is based in Nepal and works remotely worldwide.',
  ].join('\n');
}

function formatAboutReply(): string {
  return [
    'Sandesh Joshi is a Web Developer & Creative Designer based in Nepal who works remotely with clients worldwide.',
    'He builds fast, modern, responsive websites and interactive 3D digital experiences for businesses and creators using React 19, Next.js, TypeScript, Tailwind CSS, Framer Motion, and Three.js.',
    `Feel free to explore his 5 live projects or reach out at ${CONTACT_INFO.email} or WhatsApp ${CONTACT_INFO.whatsappDisplay}.`,
  ].join('\n\n');
}

function findLastMentionedProject(history: AssistantHistoryTurn[]): PortfolioBuild | null {
  for (let i = history.length - 1; i >= 0; i -= 1) {
    const lower = normalize(history[i].text);
    for (const build of PORTFOLIO_BUILDS) {
      if (lower.includes(normalize(build.title))) {
        return build;
      }
    }
  }
  return null;
}

export function getPortfolioAssistantReply(
  rawMessage: string,
  history: AssistantHistoryTurn[] = [],
): string {
  const normalized = normalize(rawMessage);
  const tokens = tokenize(rawMessage);

  if (!normalized) {
    return "Please type a question about Sandesh's projects, skills, services, or contact details.";
  }

  // Exact fast matches for starter buttons
  if (normalized === 'who is sandesh joshi' || normalized === 'who is sandesh') {
    return formatAboutReply();
  }
  if (normalized === 'what projects has he built') {
    return formatAllProjectsReply();
  }
  if (normalized === 'what services does he offer') {
    return formatServicesReply();
  }
  if (normalized === 'how can i contact him') {
    return formatContactReply();
  }

  // Greetings & polite small talk
  const greetingWords = ['hi', 'hello', 'hey', 'namaste', 'yo', 'greetings', 'hola'];
  const isShortGreeting =
    tokens.length <= 2 &&
    normalized
      .split(' ')
      .some((w) => greetingWords.includes(w) || normalized.includes('good morning') || normalized.includes('good afternoon') || normalized.includes('good evening'));
  if (isShortGreeting) {
    return "Hi! I'm Sandesh's portfolio assistant (running right in your browser). Ask me about his live projects, services, skills, work process, or how to contact him!";
  }

  if (
    /\b(thank|thanks|thank you|thx|appreciate|awesome|great|nice|cool|good job)\b/.test(normalized) &&
    tokens.length <= 4
  ) {
    return `You're welcome! Let me know if you want to explore any of Sandesh's projects or reach him on WhatsApp (${CONTACT_INFO.whatsappDisplay}).`;
  }

  if (/\b(bye|goodbye|see you|later)\b/.test(normalized)) {
    return `Take care! Whenever you're ready to build a website, you can reach Sandesh at ${CONTACT_INFO.email} or WhatsApp ${CONTACT_INFO.whatsappDisplay}.`;
  }

  // Follow-up context handling ("link", "url", "tell me more", "details", "stack")
  const isFollowUp =
    /\b(more|details|link|url|website|open it|visit it|stack|tech used)\b/.test(normalized) &&
    tokens.length <= 3;
  if (isFollowUp) {
    const recentProject = findLastMentionedProject(history);
    if (recentProject) {
      if (/\b(link|url|visit|open)\b/.test(normalized)) {
        return `You can visit ${recentProject.title} live here:\n${recentProject.liveUrl}`;
      }
      if (/\b(stack|tech)\b/.test(normalized)) {
        return `${recentProject.title} is built with ${recentProject.stack.join(', ')}.\nLive link: ${recentProject.liveUrl}`;
      }
      return formatProjectReply(recentProject);
    }
  }

  // Specific social / contact direct queries
  if (/\b(instagram|insta|ig)\b/.test(normalized)) {
    return `Here is Sandesh's Instagram profile:\n${CONTACT_INFO.instagramUrl}`;
  }
  if (/\b(facebook|fb)\b/.test(normalized)) {
    return `Here is Sandesh's Facebook profile:\n${CONTACT_INFO.facebookUrl}`;
  }
  if (/\b(whatsapp|phone|call|number|mobile|text)\b/.test(normalized) && !/\bemail\b/.test(normalized)) {
    return `You can message Sandesh directly on WhatsApp at ${CONTACT_INFO.whatsappDisplay}.`;
  }
  if (/\b(email|gmail|mail)\b/.test(normalized) && !/\b(whatsapp|contact|social)\b/.test(normalized)) {
    return `You can email Sandesh at ${CONTACT_INFO.email}.`;
  }

  // Pricing / timeline / quote / availability
  if (matchesKeyword(tokens, normalized, ['price', 'pricing', 'cost', 'rate', 'charge', 'budget', 'quote', 'how much', 'fees', 'timeline', 'how long', 'deadline', 'duration', 'available', 'availability', 'hire', 'book']) >= 2.2) {
    return [
      'Pricing and exact delivery timelines depend on the pages, design scope, and features your website needs.',
      `For a quick custom quote or availability check, message Sandesh directly on WhatsApp (${CONTACT_INFO.whatsappDisplay}) or email ${CONTACT_INFO.email}.`,
    ].join('\n\n');
  }

  // Theme / UI questions
  if (matchesKeyword(tokens, normalized, ['theme', 'dark mode', 'light mode', 'dark', 'light', 'color']) >= 2.2) {
    return 'You can switch between Light and Dark themes anytime using the sun/moon toggle button in the top navigation bar. Your preference is saved automatically.';
  }

  // Check if user asks about a specific project
  let bestBuild: PortfolioBuild | null = null;
  let bestBuildScore = 0;
  for (const build of PORTFOLIO_BUILDS) {
    const score = matchesKeyword(tokens, normalized, PROJECT_KEYWORDS[build.id] || []);
    if (score > bestBuildScore) {
      bestBuildScore = score;
      bestBuild = build;
    }
  }
  if (bestBuild && bestBuildScore >= 2.0) {
    return formatProjectReply(bestBuild);
  }

  // Score main intent categories
  const intents: { key: string; score: number; reply: () => string }[] = [
    {
      key: 'projects',
      score: matchesKeyword(tokens, normalized, [
        'project',
        'projects',
        'work',
        'works',
        'portfolio',
        'built',
        'build',
        'made',
        'website',
        'websites',
        'site',
        'sites',
        'demo',
        'live',
        'vercel',
        'showcase',
        'examples',
      ]),
      reply: formatAllProjectsReply,
    },
    {
      key: 'services',
      score: matchesKeyword(tokens, normalized, [
        'service',
        'services',
        'offer',
        'offers',
        'provide',
        'help',
        'business website',
        'landing page',
        'redesign',
        'responsive',
        'make website',
        'create website',
      ]),
      reply: formatServicesReply,
    },
    {
      key: 'skills',
      score: matchesKeyword(tokens, normalized, [
        'skill',
        'skills',
        'stack',
        'tech',
        'technology',
        'technologies',
        'tool',
        'tools',
        'react',
        'next',
        'nextjs',
        'typescript',
        'javascript',
        'tailwind',
        'three',
        'threejs',
        'webgl',
        '3d',
        'motion',
        'framer',
        'node',
        'nodejs',
        'express',
        'appwrite',
        'backend',
        'frontend',
        'html',
        'css',
        'git',
      ]),
      reply: formatSkillsReply,
    },
    {
      key: 'process',
      score: matchesKeyword(tokens, normalized, [
        'process',
        'workflow',
        'step',
        'steps',
        'method',
        'how you work',
        'how he works',
        'discovery',
        'launch',
        'qa',
        'design',
      ]),
      reply: formatProcessReply,
    },
    {
      key: 'contact',
      score: matchesKeyword(tokens, normalized, [
        'contact',
        'reach',
        'connect',
        'message',
        'talk',
        'chat',
        'social',
        'socials',
        'find',
        'touch',
        'address',
        'email',
        'whatsapp',
        'instagram',
        'facebook',
      ]),
      reply: formatContactReply,
    },
    {
      key: 'about',
      score: matchesKeyword(tokens, normalized, [
        'who',
        'about',
        'bio',
        'background',
        'developer',
        'designer',
        'location',
        'where',
        'country',
        'nepal',
        'remote',
        'live',
        'based',
        'experience',
        'introduce',
        'name',
      ]),
      reply: formatAboutReply,
    },
  ];

  // Specific check for "where is he based / live" vs "live projects"
  if (/\b(where|based|country|city|from|nepal|remote)\b/.test(normalized)) {
    return 'Sandesh Joshi is based in Nepal and works remotely with clients worldwide. You can contact him on WhatsApp (+977 9812794446) or email sandeshjoshi236@gmail.com.';
  }

  intents.sort((a, b) => b.score - a.score);
  if (intents[0].score >= 1.4) {
    return intents[0].reply();
  }

  // Honest, helpful fallback
  return [
    "I can instantly answer questions about Sandesh Joshi's background, skills, 5 live projects, services, work process, and contact info.",
    `If you'd like to ask something specific about your project, reach out directly on WhatsApp (${CONTACT_INFO.whatsappDisplay}) or email ${CONTACT_INFO.email}.`,
  ].join('\n\n');
}
