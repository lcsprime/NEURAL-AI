import { Link } from "react-router-dom";
import { PageIntro } from "../App";
import { capabilities, technologies, technologyGroups } from "../content";
import { capabilityImage } from "../slides";

const start = [
  { num: "01", title: "You describe the change", text: "A short conversation about what you are trying to change and why now." },
  { num: "02", title: "We scope it in writing", text: "A plan with the sequence, the cost range, and who does what. The people who scope it stay on it." },
  { num: "03", title: "You own the result", text: "Your team can run, change, and extend what we leave behind." },
];

export function Capabilities() {
  const groups = technologyGroups.filter((name) => name !== "All");
  return (
    <>
      <PageIntro
        kicker="Services"
        title="What we do."
        image="/images/page-technologies.jpg"
        lede="Strategy, cloud, security, networks, data, product engineering, and IT staffing, carried from the plan through implementation."
      />

      <nav className="jump-bar" aria-label="Services on this page">
        <div className="wrap jump-inner">
          {capabilities.map((item) => (
            <a key={item.slug} href={`#${item.slug}`}>
              {item.title}
            </a>
          ))}
          <a href="#technologies">Technology stack</a>
        </div>
      </nav>

      <section className="section-soft">
        <div className="wrap service-list">
          {capabilities.map((item, index) => (
            <article key={item.slug} id={item.slug} className={index % 2 ? "service-row flip" : "service-row"}>
              <div className="service-media">
                <img src={capabilityImage[item.slug]} alt="" loading={index < 2 ? "eager" : "lazy"} />
              </div>
              <div className="service-copy">
                <p className="service-num">{item.num}</p>
                <h2>{item.title}</h2>
                <p className="service-summary">{item.summary}</p>
                {item.body ? <p className="service-body">{item.body}</p> : null}
                {item.outcomes ? (
                  <>
                    <h3>What you get</h3>
                    <ul className="checks">
                      {item.outcomes.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <Link className="text-link" to={item.slug === "staffing" ? "/staffing" : `/contact?topic=${item.slug}`}>
                  {item.slug === "staffing" ? "How staffing works" : "Discuss this with us"}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-plain" id="technologies">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="kicker">Technology stack</p>
              <h2>The platforms and languages we deliver on.</h2>
            </div>
            <p>We work in the stack you already run, and recommend a change only when it pays for itself.</p>
          </div>
          <div className="stack-grid">
            {groups.map((name) => (
              <section key={name} className="stack-card">
                <h3>{name}</h3>
                <ul className="pills">
                  {technologies
                    .filter((item) => item.group === name)
                    .map((item) => (
                      <li key={item.slug} id={item.slug}>
                        {item.name}
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section-soft">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="kicker">How it starts</p>
              <h2>Three steps from first call to handover.</h2>
            </div>
            <p>No long sales cycle. A person at the firm replies within one business day.</p>
          </div>
          <ol className="feature-steps">
            {start.map((step) => (
              <li key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
