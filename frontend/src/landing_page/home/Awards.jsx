function Awards() {
  const assetColumns = [
    ["Options and Futures", "ETFs & Index Funds", "Foreign Exchange (FX)"],
    ["Stocks & IPOs", "Mutual funds", "GICs and Government Bonds"],
  ];

  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 lg:col-6 p-3 md:p-4 lg:p-5 mb-4 lg:mb-0 text-center">
          <img
            src="media/images/largestBroker.svg"
            alt="Top Canadian Trading Platform"
            className="img-fluid"
          />
        </div>
        <div className="col-12 lg:col-6 p-3 md:p-4 lg:p-5 mt-2 lg:mt-5">
          <h1 className="fs-2 md:fs-1">Leading online broker in Canada</h1>
          <p>
            2+ million StockForge clients contribute to over 15% of all retail
            order volumes in Canada daily by trading and investing in:
          </p>
          <div className="row mt-4 md:mt-5">
            {assetColumns.map((items, index) => (
              <div className="col-12 sm:col-6 mb-2 sm:mb-0" key={index}>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <img
            src="media/images/pressLogos.png"
            alt="Featured Canadian financial press logos"
            className="img-fluid mt-8"
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
