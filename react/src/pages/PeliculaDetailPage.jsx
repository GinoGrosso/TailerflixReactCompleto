import Header from "../components/Header";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import Error from "../components/Error";
import { useParams } from "react-router-dom";
export function PeliculaDetailPage() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const id = Number(useParams().id);
  useEffect(() => {
    fetch(`http://localhost:3001/api/contenido/${id}`)
      .then(response => response.json())
      .then(data => {
        setMovie(data);
        setLoading(false);
      })
      .catch(err => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (error || !movie) {
    return <Error />;
  }
  return (
    <>
      <Header />
    <main className="movie-page-container">
      <Link to="/" className="back-btn">← Volver al catálogo</Link>
      <div className="movie-details">
         <div className="movie-poster">
          <img src={movie.poster} alt={movie.titulo}/>
        </div>
        <div className="movie-info">
          <h2>{movie.titulo}</h2>
          <p><strong>Resumen:</strong> {movie.resumen}</p>
          <iframe width="560" height="315" src={movie.trailer} frameBorder="0" allowFullScreen></iframe>
          <p><strong>Reparto:</strong> {movie.reparto}</p>
        </div>
      </div>
    </main>
    </>
  );
}
