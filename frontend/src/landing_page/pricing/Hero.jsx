function Hero() {
  const pricingTiers = [
    {
      image: "media/images/pricingEquity.svg",
      alt: "Commission-free equity investing",
      title: "Free equity & ETF trades",
      description:
        "All Canadian and U.S. stock and ETF purchases (TSX, TSXV, NYSE, NASDAQ) are absolutely free — $0 commission.",
    },
    {
      image: "media/images/intradayTrades.svg",
      alt: "Options and active trading rates",
      title: "Options and active trades",
      description:
        "Flat $4.95 CAD + $0.75 per contract on equity options, and competitive tiered rates on margin and currency trades.",
    },
    {
      image: "media/images/pricingEquity.svg",
      alt: "Zero-commission mutual funds",
      title: "Free mutual funds",
      description:
        "All online mutual fund investments are absolutely free — $0 commissions and no account custody fees.",
    },
  ];

  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row text-center">
        <div className="col-12">
          <h1 className="fs-2 md:fs-1">Pricing</h1>
          <p className="mt-5 fg-secondary">
            Commission-free equity investments and flat $4.95 CAD active and
            options trades
          </p>
        </div>
      </div>
      <div className="row mt-4 md:mt-5 border-top">
        {pricingTiers.map((tier) => (
          <div
            className="col-12 md:col-6 lg:col-4 p-3 md:p-4 lg:p-5 mb-4 lg:mb-0 text-center"
            key={tier.title}
          >
            <img
              src={tier.image}
              alt={tier.alt}
              className="img-fluid w-75 h-auto"
            />
            <h2>{tier.title}</h2>
            <p className="fg-secondary mt-5">{tier.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Hero;
