# Agent Gap Mapper

Agent Gap Mapper is a small React app built from today's strongest trend signal: **AI workflow automation / agent orchestration**.

## Today's trend

The repeat signal in today's Brave research was AI workflow automation showing up across Product Hunt, Hacker News, and fresh workflow/agent coverage.

### Candidate shortlist

1. **AI workflow automation / agent orchestration** — kept because it appeared across multiple source types and can become a useful one-day MVP.
2. **AI voice agents** — cut because real credibility usually needs voice/telephony infrastructure.
3. **Viral AI image/song meme tools** — cut because the strongest signals were meme-style pages, not durable build opportunities.

## Problem

Builders keep hearing that “agents” and “workflow automation” are hot, but they still struggle to decide what part of a real workflow is safe to automate first.

## Solution

Agent Gap Mapper helps a solo builder map one recurring workflow into three buckets: what can automate now, what stays human, and what the MVP should ship first.

## Core features

1. Workflow lane picker with automation-vs-risk guidance
2. Editable workflow intake form
3. Automation gap score plus JSON handoff brief

## Scope cuts

- No live integrations or API keys
- No auth, billing, or team accounts
- No background jobs or real agent execution
- No database persistence or analytics backend
- No outbound sending to email, Slack, or CRM tools

## Run

```bash
npm install
npm run dev
```

## Test

```bash
npm run test
npm run lint
npm run build
```
