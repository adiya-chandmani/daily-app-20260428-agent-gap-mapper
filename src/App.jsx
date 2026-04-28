import { useMemo, useState } from 'react';
import { chosenTrend, scopeCuts, starterInputs, templates, trendShortlist } from './data';

const templateEntries = Object.entries(templates);

function getRiskLabel(value) {
  return ['low', 'medium', 'high', 'critical'][Math.max(0, Math.min(3, value - 1))];
}

function buildPlan(input, template) {
  const riskLabel = getRiskLabel(input.riskLevel);
  const approvalMode = input.requiresApproval ? template.humanCheck : 'Optional spot-check only';
  const automatableCount = template.automatable.length;
  const riskCount = template.risky.length;

  return {
    workflowName: input.workflowName,
    audience: input.audience,
    trend: chosenTrend.name,
    trigger: template.trigger,
    repetitiveTask: input.repetitiveTask,
    systems: input.systems,
    cadence: input.frequency,
    riskLevel: riskLabel,
    automatableCount,
    riskCount,
    automatableNow: template.automatable,
    keepHumanFor: template.risky,
    approvalMode,
    mvpGoal: `Help a ${input.audience} map one ${input.frequency} workflow into AI-safe automation lanes in under 10 minutes.`,
    successMetric: template.metric,
    buildSequence: [
      'Capture workflow inputs',
      'Score what is safe to automate now',
      'Generate a brief + handoff JSON'
    ],
    scopeCuts
  };
}

function App() {
  const [selectedKey, setSelectedKey] = useState(templateEntries[0][0]);
  const [inputs, setInputs] = useState(starterInputs);

  const template = templates[selectedKey];
  const plan = useMemo(() => buildPlan(inputs, template), [inputs, template]);
  const automationScore = plan.automatableCount * 20 + (inputs.requiresApproval ? 15 : 5) - inputs.riskLevel * 5;

  return (
    <main className="app-shell">
      <section className="hero card">
        <p className="eyebrow">Agent Gap Mapper</p>
        <h1>Map what your workflow can automate now — and what still needs a human.</h1>
        <p className="subtle">
          Today&apos;s winner trend is agentic workflow automation. This MVP turns that trend into a practical scoping tool instead of pretending to be a full agent platform.
        </p>
      </section>

      <section className="grid two-up">
        <article className="card">
          <div className="section-header">
            <h2>Why this trend won</h2>
            <span>{chosenTrend.engagement}</span>
          </div>
          <div className="note-box compact">
            <strong>{chosenTrend.name}</strong>
            <p>Picked because it shows repeat signals and is realistic to ship as a one-day MVP.</p>
          </div>
          <div className="stack top-gap">
            {chosenTrend.whyNow.map((item) => (
              <div className="trend-proof" key={item.url}>
                <strong>{item.label}</strong>
                <p>{item.detail}</p>
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.url}
                </a>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <div className="section-header">
            <h2>Shortlist + filter</h2>
            <span>Research output</span>
          </div>
          <div className="stack">
            {trendShortlist.map((item) => (
              <div className="trend-proof" key={item.name}>
                <strong>{item.name}</strong>
                <p>{item.rationale}</p>
                <p className="subtle">Sources: {item.sources} · Recency: {item.recency}</p>
              </div>
            ))}
          </div>
          <ul className="bullet-list top-gap">
            {chosenTrend.filterRationale.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid two-up">
        <article className="card">
          <div className="section-header">
            <h2>Choose a workflow lane</h2>
            <span>Feature 1</span>
          </div>
          <div className="chip-row">
            {templateEntries.map(([key, value]) => (
              <button
                key={key}
                type="button"
                className={`chip ${selectedKey === key ? 'active' : ''}`}
                onClick={() => setSelectedKey(key)}
              >
                {value.label}
              </button>
            ))}
          </div>
          <div className="workflow-box">
            <h3>{template.label}</h3>
            <p><strong>Trigger:</strong> {template.trigger}</p>
            <h4>Automate now</h4>
            <ul className="bullet-list tight-list">
              {template.automatable.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h4>Keep human-in-the-loop</h4>
            <ul className="bullet-list tight-list">
              {template.risky.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </article>

        <article className="card">
          <div className="section-header">
            <h2>Workflow intake</h2>
            <span>Feature 2</span>
          </div>
          <div className="form-grid">
            <label>
              Workflow name
              <input value={inputs.workflowName} onChange={(event) => setInputs({ ...inputs, workflowName: event.target.value })} />
            </label>
            <label>
              Target user
              <input value={inputs.audience} onChange={(event) => setInputs({ ...inputs, audience: event.target.value })} />
            </label>
            <label>
              Repetitive task
              <input value={inputs.repetitiveTask} onChange={(event) => setInputs({ ...inputs, repetitiveTask: event.target.value })} />
            </label>
            <label>
              Current systems
              <input value={inputs.systems} onChange={(event) => setInputs({ ...inputs, systems: event.target.value })} />
            </label>
            <label>
              Frequency
              <input value={inputs.frequency} onChange={(event) => setInputs({ ...inputs, frequency: event.target.value })} />
            </label>
            <label>
              Risk level
              <input type="range" min="1" max="4" value={inputs.riskLevel} onChange={(event) => setInputs({ ...inputs, riskLevel: Number(event.target.value) })} />
              <span className="range-value">{inputs.riskLevel} / 4 ({getRiskLabel(inputs.riskLevel)})</span>
            </label>
            <label className="checkbox-row">
              <input type="checkbox" checked={inputs.requiresApproval} onChange={(event) => setInputs({ ...inputs, requiresApproval: event.target.checked })} />
              Keep a required human approval step
            </label>
          </div>
        </article>
      </section>

      <section className="grid two-up">
        <article className="card">
          <div className="section-header">
            <h2>Automation gap score</h2>
            <span>Feature 3</span>
          </div>
          <div className="score-box">
            <strong>{automationScore}/100</strong>
            <p>{plan.automatableCount} automatable steps vs. {plan.riskCount} risky steps.</p>
          </div>
          <div className="brief-card">
            <p><strong>MVP goal:</strong> {plan.mvpGoal}</p>
            <p><strong>Success metric:</strong> {plan.successMetric}</p>
            <p><strong>Approval mode:</strong> {plan.approvalMode}</p>
            <h3>Build sequence</h3>
            <ul className="bullet-list tight-list">
              {plan.buildSequence.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3>Scope cuts</h3>
            <ul className="bullet-list tight-list">
              {scopeCuts.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </article>

        <article className="card">
          <div className="section-header">
            <h2>JSON handoff</h2>
            <span>README / prompt / ticket ready</span>
          </div>
          <pre className="export-box">{JSON.stringify(plan, null, 2)}</pre>
        </article>
      </section>
    </main>
  );
}

export default App;
