/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:11:20
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import SplashScreen from "./components/SplashScreen.jsx";
import "./index.css";

function Root() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("splashSeen");
    if (seen) {
      setReady(true);
    } else {
      const timer = setTimeout(() => setReady(true), 1800);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      {!ready && <SplashScreen />}
      {ready && <App />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
