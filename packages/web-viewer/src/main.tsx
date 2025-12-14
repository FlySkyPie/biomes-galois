// import "./assets/main.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";

console.log(document.getElementById("app"))

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
