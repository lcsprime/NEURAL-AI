import { Link } from "react-router-dom";
import { products, site } from "../content";

export function Collab({ tone }) {
  return (
    <p className={tone === "dark" ? "collab collab-dark" : "collab"}>
      <span className="collab-dot" aria-hidden="true" />
      Built in collaboration with{" "}
      <a href={site.partner.url} target="_blank" rel="noreferrer">
        {site.partner.name}
      </a>
    </p>
  );
}

function HirePreview() {
  const rows = [
    { initials: "AP", name: "Candidate A", skills: ["Go", "gRPC", "Kubernetes"], score: 92 },
    { initials: "MZ", name: "Candidate B", skills: ["Go", "Distributed systems"], score: 88 },
    { initials: "LM", name: "Candidate C", skills: ["Go", "PostgreSQL"], score: 78 },
  ];
  return (
    <div className="pv" aria-hidden="true">
      <div className="pv-bar">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        Senior Go Engineer · Shortlist
      </div>
      <ul className="pv-rows">
        {rows.map((row) => (
          <li key={row.initials}>
            <span className="pv-avatar">{row.initials}</span>
            <span className="pv-who">
              <strong>{row.name}</strong>
              <span>
                {row.skills.map((skill) => (
                  <em key={skill}>{skill}</em>
                ))}
              </span>
            </span>
            <span className={row.score >= 85 ? "pv-score high" : "pv-score"}>{row.score}</span>
          </li>
        ))}
      </ul>
      <p className="pv-foot">Advisory score · a recruiter makes every decision</p>
    </div>
  );
}

function EvaluatePreview() {
  return (
    <div className="pv" aria-hidden="true">
      <div className="pv-bar">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        Scorecard · Backend debugging
      </div>
      <div className="pv-score-grid">
        <div>
          <span>Bug 1 · ~7 min</span>
          <strong className="ok">Solved</strong>
        </div>
        <div>
          <span>Bug 2 · ~13 min</span>
          <strong className="ok">Solved</strong>
        </div>
        <div>
          <span>Instruction quality</span>
          <strong>High</strong>
        </div>
        <div>
          <span>Focus-loss flags</span>
          <strong>0</strong>
        </div>
      </div>
      <div className="pv-meter">
        <span>AI tokens used</span>
        <div>
          <i style={{ width: "38%" }} />
        </div>
        <span>38% of budget</span>
      </div>
      <p className="pv-foot">Full-screen, timed, and metered</p>
    </div>
  );
}

export function ProductCards({ compact = false }) {
  return (
    <div className={compact ? "product-grid compact" : "product-grid"}>
      {products.map((item) => (
        <article key={item.slug} className="product-card" id={item.slug}>
          <div className="product-visual">{item.slug === "hire" ? <HirePreview /> : <EvaluatePreview />}</div>
          <div className="product-body">
            <p className="product-tag">{item.tag}</p>
            <h3>{item.name}</h3>
            <p className="product-title">{item.title}</p>
            <p className="product-summary">{item.summary}</p>
            {compact ? null : (
              <ul className="checks">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            <div className="product-foot">
              <a className="btn btn-primary btn-sm" href={item.url} target="_blank" rel="noreferrer">
                {item.cta}
              </a>
              <span className="product-host">{item.host}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <div>
          <p className="kicker">Next step</p>
          <h2>Let’s find out if we’re a good fit.</h2>
          <p>Tell us what you are trying to change. A person at the firm replies within one business day.</p>
        </div>
        <div className="actions">
          <Link className="btn btn-primary" to="/contact">
            Request a consultation
          </Link>
          <a className="btn btn-line btn-quiet" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
