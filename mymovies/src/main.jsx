import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import FavoritesProvider from "./contexts/FavoritesProvider.jsx";
import ThemeProvider from "./contexts/ThemeProvider.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./components/HomePage.jsx";
import NotFoundPage from "./components/NotFoundPage.jsx";
import AboutPage from "./components/AboutPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} >
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} >
                <Route path="xpto" element={<p>XPTO</p>} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  </StrictMode>,
);
