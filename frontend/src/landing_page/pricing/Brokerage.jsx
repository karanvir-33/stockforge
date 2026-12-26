function Brokerage() {
  const feeRules = [
    "Broker-assisted trades and risk-management auto-liquidation: Additional charge of $25 CAD + applicable HST/GST per order.",
    "Digital trade confirmations will be sent via e-mail.",
    "Paper copies of trade confirmations or statements, if requested, are charged $5 CAD per document. Courier charges apply.",
    "For non-resident cash accounts, 0.5% or $15 CAD per executed order for equities (whichever is lower).",
    "For non-resident margin accounts, 0.5% or $25 CAD per executed order for equities (whichever is lower).",
    "If an account carries an overdue debit balance, orders placed may incur a $10 CAD handling fee per executed order in addition to standard margin interest.",
  ];

  return (
    <div className="container border-top mt-12 px-3 py-4 md:p-5">
      <div className="row mt-4 md:mt-5">
        <div className="col-12 lg:col-8 p-3 md:p-4 lg:p-5 mb-4 lg:mb-0">
          <a href="" className="text-decoration-none text-center">
            <h4 className="">Commission calculator</h4>
          </a>
          <ul className="mt-7 fg-secondary" style={{ lineHeight: 2.2 }}>
            {feeRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <div className="col-12 lg:col-4 p-3 md:p-4 lg:p-5 text-center">
          <a href="" className="text-decoration-none">
            <h4 className="">Fee schedule</h4>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
