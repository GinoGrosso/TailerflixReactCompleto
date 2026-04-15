import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage.jsx";
import { PeliculaDetailPage } from "./pages/PeliculaDetailPage.jsx";
import NotFound from "./pages/NotFound.jsx";
// Componente raíz de la SPA.
// AQUÍ debes definir las rutas principales usando React Router.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pelicula/:id" element={<PeliculaDetailPage />} />
        <Route path="/*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  );
}

