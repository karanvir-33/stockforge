import { Routes, Route } from "react-router-dom";
import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Summary from "./Summary";
import WatchList from "./WatchList";
import NotFound from "./NotFound";
import ActionWindow from "./ActionWindow";
import { useContext } from "react";
import { MyContext } from "../MyContext";

function Dashboard() {
  const { selectedStock } = useContext(MyContext);

  return (
    <div className="dashboard-container">
      <WatchList />

      {selectedStock?.isSelected ? (
        <ActionWindow />
      ) : (
        <div className="content">
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      )}
    </div>
  );
}

export default Dashboard;