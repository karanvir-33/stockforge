import Menu from "./Menu";

function TopBar() {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">S&amp;P 500</p>
          <p className="index-points">{5850.4}</p>
          <p className="percent">+0.65%</p>
        </div>
        <div className="nifty">
          <p className="index">NASDAQ</p>
          <p className="index-points">{18920.8}</p>
          <p className="percent">+0.84%</p>
        </div>
      </div>
      <Menu />
    </div>
  );
}

export default TopBar;