function Hero() {
  const columns = [
    [
      "StockForge is an educational trading platform built to showcase clean UI design, transparent pricing layouts, and intuitive order workflows for retail investors.",
      "The project focuses on removing friction from market exploration with fast, responsive interfaces and clear portfolio tracking.",
      "Users can test simulated watchlists, order placement, and portfolio analytics in a risk-free environment designed for learning.",
    ],
    [
      "Alongside core trading screens, StockForge includes educational sections and product breakdowns that demonstrate how modern investment ecosystems are structured.",
      {
        highlight: "StockForge Labs",
        rest: " highlights experimental tools and interface concepts created as part of this portfolio build.",
      },
      "Explore the platform pages to see pricing simulations, product demos, and interactive dashboard features in action.",
    ],
  ];

  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12">
          <h1 className="fs-3xl text-center fw-semibold">
            Exploring commission-free investing experiences.
            <br />
            Built with modern web technology.
          </h1>
        </div>
      </div>

      <div
        className="row mt-4 md:mt-5 border-top fg-secondary"
        style={{ lineHeight: "1.8" }}
      >
        {columns.map((paragraphs, colIndex) => (
          <div
            className="col-12 lg:col-6 mt-4 md:mt-5 px-3 md:px-4 lg:px-5 mb-4 lg:mb-0"
            key={colIndex}
          >
            {paragraphs.map((item, idx) => (
              <p key={idx}>
                {typeof item === "string" ? (
                  item
                ) : (
                  <>
                    <span className="fw-semibold">{item.highlight}</span>
                    {item.rest}
                  </>
                )}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Hero;
