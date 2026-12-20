export const capabilityImage = {
  strategy: "/images/cap-strategy.jpg",
  "product-development": "/images/cap-product.jpg",
  cloud: "/images/cap-cloud.jpg",
  security: "/images/cap-security.jpg",
  network: "/images/cap-network.jpg",
  data: "/images/cap-data.jpg",
  iot: "/images/cap-iot.jpg",
  transformation: "/images/cap-change.jpg",
  staffing: "/images/cap-staffing.jpg",
};

export const siteImages = [
  ...new Set([
    "/images/hero-firm.jpg",
    "/images/hero-cloud.jpg",
    "/images/hero-strategy.jpg",
    "/images/page-services.jpg",
    "/images/page-industries.jpg",
    "/images/page-staffing.jpg",
    "/images/page-products.jpg",
    "/images/page-company.jpg",
    "/images/page-contact.jpg",
    ...Object.values(capabilityImage),
  ]),
];
