const breakdown = [
  { label: "Emergency Funds", value: 0, total: 20 },
  { label: "Liquidity", value: 11, total: 20 },
  { label: "Investments", value: 20, total: 20 },
  { label: "Health Insurance", value: 20, total: 20 },
  { label: "Life Insurance", value: 7, total: 20 },
  { label: "Savings", value: 16, total: 20 },
];

function BreakdownItem({ item }) {
  const pct = (item.value / item.total) * 100;

  return (
    <li className="breakdown-item">
      <div className="breakdown-meta">
        <span>{item.label}</span>
        <span>
          {item.value} / {item.total}
        </span>
      </div>
      <div
        className="breakdown-track"
        role="progressbar"
        aria-label={`${item.label} score`}
        aria-valuemin={0}
        aria-valuemax={item.total}
        aria-valuenow={item.value}
      >
        <span className="breakdown-fill" style={{ width: `${pct}%` }} />
      </div>
    </li>
  );
}

export default function ScoreSection() {
  return (
    <section className="panel score-panel" aria-labelledby="score-heading">
      <div className="score-left">
        <div className="bubble" role="note">
          You need <strong>+27</strong> points to reach a <strong>good</strong>{" "}
          score of 70
        </div>
        <div className="gauge" aria-label="Current WealthUp Score 43 out of 100">
          <div className="gauge-inner">
            <p className="gauge-score">43</p>
            <p className="gauge-label">Current WealthUp Score</p>
          </div>
        </div>
        <p className="peer-note">
          Better than <strong>46%</strong> of peers
        </p>
      </div>
      <div className="score-right">
        <h2 id="score-heading">Financial independence age</h2>
        <article className="trajectory-card">
          <div className="trajectory-block">
            <p className="small-muted">Current Trajectory</p>
            <p className="trajectory-number">65</p>
            <p className="micro-copy">Based on current savings you have</p>
          </div>
          <div className="younger-pill">27 years sooner!</div>
          <div className="trajectory-block">
            <p className="small-muted accent-text">Your Potential</p>
            <p className="trajectory-number accent-text">38</p>
            <p className="micro-copy">
              By following our personalized roadmap
            </p>
          </div>
        </article>
        <div className="breakdown-wrap">
          <h3>Your score breakdown</h3>
          <ul className="breakdown-list">
            {breakdown.map((item) => (
              <BreakdownItem key={item.label} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
