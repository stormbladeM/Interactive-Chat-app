import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import InteractiveChat from "./interactive chat.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <InteractiveChat />
  </StrictMode>
);
