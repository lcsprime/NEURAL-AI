import { Link } from "react-router-dom";
import { HeroSplit } from "../components/Gallery";
import { Collab, ProductCards } from "../components/Products";
import { capabilityImage } from "../slides";

const slides = [
  {
    image: "/images/page-staffing.jpg",
    kicker: "Irving, Texas",
    title: "A firm, not a vendor.",
    text: "The people who scope the work stay on it, from the plan through implementation.",
    to: "/company",
    cta: "About the firm",
  },
  {
    image: "/images/scene-cloud.jpg",
    kicker: "Cloud and infrastructure",
    title: "The platforms the business already runs on.",
    text: "AWS, Microsoft Azure, Google Cloud, and the network under them.",
    to: "/capabilities#cloud",
    cta: "See cloud work",
  },
  {
    image: "/images/work-strategy.jpg",
    kicker: "Strategy and delivery",
    title: "Advice that continues into the build.",
    text: "Strategy, security, data, and the systems your team will operate.",
    to: "/capabilities",
    cta: "See our services",
  },
];

const heroFacts = [
  { value: "2024", label: "Founded in Irving, Texas" },
  { value: "9", label: "Services, one accountable team" },
  { value: "C2C · W2 · C2H", label: "Staffing engagement models" },
  { value: "1 day", label: "Reply to a new enquiry" },
];

const platforms = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Cloudflare",
  "Kubernetes",
  "Terraform",
  "Snowflake",
  "PostgreSQL",
];

const practices = [
  { slug: "strategy", title: "IT strategy and advisory", text: "What to change, and in what order." },
  { slug: "cloud", title: "Cloud migration and management", text: "A sequenced move onto AWS, Azure, or Google Cloud." },
  { slug: "security", title: "Cybersecurity and compliance", text: "The risks that matter for your size and your data." },
  { slug: "network", title: "Network and infrastructure", text: "The network the applications depend on." },
  { slug: "data", title: "Data and analytics", text: "Reporting that matches the systems of record." },
  { slug: "transformation", title: "Digital transformation", text: "One workflow, changed until it holds." },
];

const also = [
  { title: "Product development", text: "Software your team can run after we leave.", to: "/capabilities#product-development" },
  { title: "IoT and sensor systems", text: "From the sensor to someone who can act.", to: "/capabilities#iot" },
  { title: "IT staffing", text: "Pre-screened engineers, placed against a written role.", to: "/staffing" },
];

const points = [
  {
    title: "Fast to diagnose, careful to build",
    text: "We get into the systems quickly. The build takes the time it needs.",
  },
  {
    title: "You can see the work",
    text: "Progress, cost, and a change of plan are said out loud.",
  },
  {
    title: "Outcome first",
    text: "The measure is what changes for the business.",
  },
  {
    title: "Knowledge, not dependency",
    text: "Your team should understand and own what was built.",
  },
];

const sectors = [
  { title: "Healthcare", text: "Careful systems around the clinical record.", to: "/industries#healthcare", image: "/images/sector-health.jpg" },
  { title: "Financial services", text: "Access, audit, and the systems around them.", to: "/industries#financial-services", image: "/images/sector-finance.jpg" },
  { title: "Manufacturing", text: "The plant floor, connected without opening it up.", to: "/industries#manufacturing", image: "/images/sector-factory.jpg" },
  { title: "Professional services", text: "Tools a firm can run its own delivery on.", to: "/industries#professional-services", image: "/images/sector-services.jpg" },
  { title: "Retail and commerce", text: "Inventory, orders, and the path between them.", to: "/industries#retail", image: "/images/sector-retail.jpg" },
  { title: "Education and research", text: "Dependable systems on a real budget.", to: "/industries#education", image: "/images/sector-education.jpg" },
];

export function Home() {
  return (
    <>
      <HeroSplit
        eyebrow="IT consulting · Staffing · Product engineering"
        title="Technology that moves your business"
        accent="forward."
        text="Neural AI Computing helps US organizations plan, build, and run the systems that power their operations, and hire pre-screened technology talent faster."
        facts={heroFacts}
        slides={slides}
      />

      <section className="platform-strip" aria-label="Platforms we deliver on">
        <div className="wrap platform-inner">
          <p>Delivering on the platforms you already run</p>
          <ul>
            {platforms.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="kicker">Services</p>
              <h2>Six practice areas. One accountable firm.</h2>
            </div>
            <p>
              The work we carry from the plan through implementation, with the same people from the first call to
              handover. <Link to="/capabilities">See all services</Link>
            </p>
          </div>
          <ul className="service-cards">
            {practices.map((item) => (
              <li key={item.slug}>
                <Link to={`/capabilities#${item.slug}`}>
                  <span className="service-card-media">
                    <img src={capabilityImage[item.slug]} alt="" loading="lazy" />
                  </span>
                  <span className="service-card-copy">
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                    <em>Learn more</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="also-row">
            {also.map((item) => (
              <li key={item.title}>
                <Link to={item.to}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section home-why">
        <div className="wrap why-grid">
          <div className="why-media">
            <img src="/images/sector-services.jpg" alt="" loading="lazy" />
            <div className="why-badge">
              <strong>Irving, Texas</strong>
              <span>Serving organizations across the US since 2024</span>
            </div>
          </div>
          <div className="why-copy">
            <p className="kicker">Why Neural AI Computing</p>
            <h2>A firm, not a vendor.</h2>
            <p className="why-lead">
              We start from what you need. The people who scope the work stay on it, and your team owns what we
              build.
            </p>
            <ul className="why-points">
              {points.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" to="/company">
              About the firm
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-products">
        <div className="wrap">
          <div className="split-head">
            <div>
              <Collab />
              <h2>Our products: the EVMS hiring suite.</h2>
            </div>
            <p>
              AI hiring platforms we built and use in our own recruiting, with experienced people making every
              decision. Every profile we submit is L1-screened first. <Link to="/products">See all products</Link>
            </p>
          </div>
          <ProductCards compact />
        </div>
      </section>

      <section className="home-section">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="kicker">Industries</p>
              <h2>Sectors we serve.</h2>
            </div>
            <p>
              The same practices, inside the constraints of each sector. <Link to="/industries">See all industries</Link>
            </p>
          </div>
          <ul className="sector-tiles">
            {sectors.map((item) => (
              <li key={item.title}>
                <Link to={item.to}>
                  <img src={item.image} alt="" loading="lazy" />
                  <span>
                    <strong>{item.title}</strong>
                    <em>{item.text}</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
