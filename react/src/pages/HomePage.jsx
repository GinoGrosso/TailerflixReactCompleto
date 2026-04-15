import Header from "../components/Header.jsx";
import { useEffect, useState } from "react";
import Loading from "../components/Loading.jsx";
import Error from "../components/Error.jsx";
import { Link } from "react-router-dom";
export function HomePage() {
  const generos = ['Ciencia Ficción', 'Drama', 'Suceso Real', 'Suspenso', 'Fantasía', 'Familia', 'Acción', 'Terror', 'Aventura'].sort()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('http://localhost:3001/api/contenido')
      .then(response => response.json())
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(err => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  return (
    <section>
    <Header />
    <main>
      <article className="filters"></article>
      {generos.map((gen) => {
         return (
           <article className="genero">
              <h2>{gen}</h2>
              {movies.filter(cont => cont.gen === gen).map((contenido) => {
  const { id, poster, titulo, categoria } = contenido
  return <div className="card">
              <Link to ={`/pelicula/${id}`}>
                <div className="card-picture">
                    <img src={poster} alt={titulo} title={titulo}/>
                </div>
                <div className="card-bottom">
                    <p className="card-bottom-title">{titulo}</p>
                    <p>{categoria}</p>
                </div>
              </Link>
            </div>
})}
           </article>
  )})}
    </main>
    </section>
  );
}

