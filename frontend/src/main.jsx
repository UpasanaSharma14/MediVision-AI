import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/plus-jakarta-sans";
import "./index.css";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { ActiveScanProvider } from "./context/ActiveScanContext";
import { NotificationsProvider } from "./context/NotificationsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <NotificationsProvider>
          <ActiveScanProvider>
            <App />
          </ActiveScanProvider>
        </NotificationsProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);