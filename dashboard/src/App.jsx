import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { checksession } from "./api/auth";
import { MyContext } from "./MyContext";

function AuthGate() {
  const [status, setStatus] = useState("checking"); // "checking" | "authorized" | "unauthorized"
  const [username, setUserName] = useState("");
  const [selectedStock, setSelectedStock] = useState({
    isSelected: false,
    stockName: "",
    stockPrice: null,
    mode: "",
  });

  useEffect(() => {
    checksession()
      .then((username) => {
        if (username) {
          setUserName(username);
          setStatus("authorized");
        } else {
          setStatus("unauthorized");
        }
      })
      .catch(() => {
        setStatus("unauthorized");
      });
  }, []);

  if (status === "unauthorized") {
    return <Navigate to="/login" replace />;
  }

  if (status !== "authorized") {
    return <p className="p-4">Checking session...</p>;
  }

  const providerValues = {
    username,
    setUserName,
    selectedStock,
    setSelectedStock,
  };

  return (
    <MyContext.Provider value={providerValues}>
      <Home />
    </MyContext.Provider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster
        richColors
        position="top-center"
        closeButton
        visibleToasts={1}
        toastOptions={{ duration: 3000 }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/*" element={<AuthGate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;