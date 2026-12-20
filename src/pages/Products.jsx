import { Link } from "react-router-dom";
import { PageIntro } from "../App";
import { Collab, ProductCards } from "../components/Products";
import { site } from "../content";

const together = [
  {
    num: "01",
    title: "Shortlist with EVMS Hire",
    text: "Every application is parsed and matched to the must-haves, with the evidence for each match.",
  },
  {
    num: "02",
    title: "Screen with EVMS Evaluate",
    text: "Shortlisted candidates get a private link to a timed debugging exercise with a metered AI assistant.",
  },
  {
    num: "03",
    title: "Your team decides",
    text: "Scores are advisory. People make every hiring decision, and every move is in the audit trail.",
  },
];

export function Products() {
  return (
    <>
      <PageIntro
        kicker="Products"
        title="The EVMS suite."
        image="/images/page-products.jpg"
        tone="day"
        lede="AI hiring platforms we use in our own staffing work, built in collaboration with LCS Prime."
      />

      <section className="section-soft">
        <div className="wrap">
          <div className="split-head">
            <div>
              <Collab />
              <h2>Two products. One hiring workflow.</h2>
            </div>
            <p>
              {site.name} pairs experienced recruiters and consultants with hiring platforms we built.
              Use each product on its own, or together from shortlist to decision.
            </p>
          </div>
          <ProductCards />
        </div>
      </section>

      <section className="section-plain">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="kicker">How they work together</p>
              <h2>From 300 resumes to the people worth hiring.</h2>
            </div>
            <p>
              The same tools sit behind our{" "}
              <Link to="/staffing">IT staffing</Link> service, so every profile we submit has already been
              screened.
            </p>
          </div>
          <ol className="feature-steps">
            {together.map((step) => (
              <li key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="partner-strip">
            <div>
              <p className="kicker">In collaboration</p>
              <p>
                EVMS Hire and EVMS Evaluate are part of the EVMS suite, developed together with{" "}
                <a href={site.partner.url} target="_blank" rel="noreferrer">
                  {site.partner.name}
                </a>
                . Pricing, sign-in, and access requests are handled on each product’s own site.
              </p>
            </div>
            <Link className="btn btn-line btn-quiet" to="/contact?topic=evms">
              Ask about a demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
