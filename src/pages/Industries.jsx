import { PageIntro } from "../App";
import { industries } from "../content";

const images = {
  healthcare: "/images/sector-health.jpg",
  "financial-services": "/images/sector-finance.jpg",
  manufacturing: "/images/sector-factory.jpg",
  "professional-services": "/images/sector-services.jpg",
  retail: "/images/sector-retail.jpg",
  education: "/images/sector-education.jpg",
};

export function Industries() {
  return (
    <>
      <PageIntro
        kicker="Industries"
        title="The sectors."
        image="/images/page-industries.jpg"
        tone="day"
        lede="Healthcare, financial services, manufacturing, professional services, retail, and education."
      />
      <section className="section-soft">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="kicker">Sectors we serve</p>
              <h2>The same practices, inside the constraints of the sector.</h2>
            </div>
            <p>Each sector has its own rules about data, uptime, and change. We plan the work around them.</p>
          </div>
          <ol className="sector-cards">
            {industries.map((item) => (
              <li key={item.slug} id={item.slug}>
                {images[item.slug] ? <img src={images[item.slug]} alt="" loading="lazy" /> : null}
                <div className="sector-body">
                  <h2>{item.title}</h2>
                  <p className="sector-summary">{item.summary}</p>
                  {item.work ? (
                    <ul className="checks">
                      {item.work.slice(0, 3).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                  <ul className="pills">
                    {item.tech.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
