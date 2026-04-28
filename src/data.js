export const trendShortlist = [
  {
    name: 'AI workflow automation / agent orchestration',
    sources: 5,
    recency: '11 hours to 4 days',
    rationale: 'Repeated across Product Hunt categories, Hacker News discussions, and fresh workflow/agent blog coverage.'
  },
  {
    name: 'AI voice agents',
    sources: 1,
    recency: '1 week',
    rationale: 'Real interest, but shipping anything credible in one day usually needs telephony or voice infra.'
  },
  {
    name: 'Viral AI image/song meme tools',
    sources: 2,
    recency: '1 day',
    rationale: 'Clearly hot, but signals were mostly TikTok meme pages and weak for a durable MVP without social APIs.'
  }
];

export const chosenTrend = {
  name: 'AI workflow automation / agent orchestration',
  engagement: 'Approx. 5 fresh mentions across product, forum, editorial, and tooling pages in this scan.',
  whyNow: [
    {
      label: 'Product Hunt: AI workflow automation',
      detail: 'Dedicated category page surfaces multiple current tools and explicitly frames this as a hot buyer/problem space.',
      url: 'https://www.producthunt.com/categories/ai-workflow-automation'
    },
    {
      label: 'Product Hunt: AI agents',
      detail: 'Agent tools are being compared around workflow ownership, approvals, integrations, and operational safety.',
      url: 'https://www.producthunt.com/categories/ai-agents'
    },
    {
      label: 'Hacker News orchestration thread',
      detail: 'Builders are actively discussing how multi-agent workflows work in production, which is a strong community pain signal.',
      url: 'https://news.ycombinator.com/item?id=47660705'
    },
    {
      label: 'Hermes + n8n coverage',
      detail: 'Fresh blog coverage shows workflow automation is moving from rigid trigger chains toward context-aware agentic flows.',
      url: 'https://www.bluehost.com/blog/hermes-agent-n8n-automated-workflows/'
    },
    {
      label: 'Recent workflow automation guide',
      detail: 'Fresh editorial comparisons keep highlighting AI/LLM nodes, agents, and workflow builders as mainstream evaluation criteria.',
      url: 'https://toolradar.com/guides/best-workflow-automation-tools'
    }
  ],
  filterRationale: [
    'Kept only candidates repeated across multiple source types, not a single meme page.',
    'Rejected trends that need heavy infra (voice, telephony, full agent runtime) to feel real in one day.',
    'Preferred a trend that can become a useful shippable MVP without external APIs.'
  ]
};

export const templates = {
  support: {
    label: 'Inbox triage lane',
    trigger: 'New support or customer message arrives',
    automatable: ['Summarize the message', 'Classify urgency and topic', 'Draft a response outline'],
    risky: ['Auto-send replies', 'Promise refunds or policy exceptions'],
    humanCheck: 'Final send approval',
    metric: 'Reduce first-response prep time by 60%'
  },
  content: {
    label: 'Content repurposing lane',
    trigger: 'A source asset like a webinar or long post is published',
    automatable: ['Extract hooks and quotes', 'Generate channel-specific drafts', 'Package CTA variants'],
    risky: ['Factual claims without proof', 'Brand-voice drift'],
    humanCheck: 'Claims and tone review',
    metric: 'Ship a week of derivative content from one asset'
  },
  ops: {
    label: 'Weekly ops brief lane',
    trigger: 'Team needs a recurring KPI or status summary',
    automatable: ['Collect selected inputs', 'Highlight deltas and blockers', 'Draft next-step owners'],
    risky: ['Wrong numbers', 'External sharing without sign-off'],
    humanCheck: 'Numbers verification',
    metric: 'Cut manual reporting time by 90 minutes weekly'
  }
};

export const starterInputs = {
  workflowName: 'Founder follow-up pipeline',
  audience: 'solo founder',
  repetitiveTask: 'review leads, draft replies, and decide who needs a human follow-up',
  systems: 'Notion, Gmail, and a spreadsheet',
  frequency: 'daily',
  riskLevel: 3,
  requiresApproval: true
};

export const scopeCuts = [
  'No live integrations or API keys',
  'No auth, billing, or team accounts',
  'No background jobs or real agent execution',
  'No database persistence or analytics backend',
  'No outbound sending to email, Slack, or CRM tools'
];
