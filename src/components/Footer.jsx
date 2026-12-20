import { Link } from "react-router-dom";
import { capabilities, products, site, technologies } from "../content";
import { Visitors } from "./Visitors";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <p className="foot-name">
            <span className="foot-mark">
              <img src="/logo-mark.png?v=4" alt="" width="30" height="20" />
            </span>
            {site.legal}
          </p>
          <p>IT consulting, staffing, and product engineering in {site.location}.</p>
          <a className="foot-social" href="https://www.linkedin.com/company/neural-ai-computing-2024/" target="_blank" rel="noreferrer">
            Follow us on LinkedIn
          </a>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {capabilities.slice(0, 6).map((item) => (
              <li key={item.slug}>
                <Link to={`/capabilities#${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Technologies</h2>
          <ul>
            {technologies
              .filter((item) => item.featured)
              .map((item) => (
                <li key={item.slug}>
                  <Link to={`/capabilities#${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            <li>
              <Link to="/capabilities#technologies">Full technology stack</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Products</h2>
          <ul>
            {products.map((item) => (
              <li key={item.slug}>
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <Link to="/products">All products</Link>
            </li>
            <li className="foot-collab">
              In collaboration with{" "}
              <a href={site.partner.url} target="_blank" rel="noreferrer">
                {site.partner.name}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2>Firm</h2>
          <ul>
            <li>
              <Link to="/company">Company</Link>
            </li>
            <li>
              <Link to="/staffing">Staffing</Link>
            </li>
            <li>
              <Link to="/industries">Industries</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap legal">
        <p>
          © {site.legal}. All rights reserved.
        </p>
        <Visitors />
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}
