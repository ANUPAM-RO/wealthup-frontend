const steps = [
  {
    id: "Step 1 : Critical",
    title: "Build your safety net (Emergency fund)",
    description:
      "Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.",
    cta: "Start Investing Today",
    points: "+20 pts",
    active: true,
  },
  {
    id: "Step 2",
    title: "Optimize investments",
    description:
      "Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile.",
    cta: "Begin Investing",
    points: "+12 pts",
    active: false,
  },
  {
    id: "Step 3",
    title: "Maximize growth",
    description:
      "Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles.",
    cta: "Analyse your Mutual Funds",
    points: "+8 pts",
    active: false,
  },
];

function RoadmapCard({ step }) {
  return (
    <article className={`roadmap-card${step.active ? " active" : ""}`}>
      <p className={`step-kicker${step.active ? " critical" : ""}`}>{step.id}</p>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
      <button type="button" className="cta-button">
        {step.cta}
        <span>{step.points}</span>
      </button>
      <p className="lock-note">Complete step 1 (critical) to unlock</p>
    </article>
  );
}

export default function RoadmapSection() {
  return (
    <section className="panel roadmap-panel" aria-labelledby="roadmap-title">
      <h2 id="roadmap-title">
        Your personalized roadmap to <strong>70+ WealthUp</strong> score
      </h2>
      <div className="roadmap-grid">
        {steps.map((step) => (
          <RoadmapCard key={step.id} step={step} />
        ))}
      </div>
    </section>
  );
}
