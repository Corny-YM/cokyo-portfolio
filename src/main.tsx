import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

import "./styles/global.css";
// import "./styles/colors.css";
// import "./styles/dark.css";
// import "./styles/style.css";
// import "./styles/plugins.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
