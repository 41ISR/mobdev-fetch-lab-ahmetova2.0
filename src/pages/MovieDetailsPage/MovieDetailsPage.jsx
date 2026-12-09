import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import MovieDetails from '../../components/MovieDetails/MovieDetails';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import './MovieDetailsPage.css';

function MovieDetailsPage() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      setError(null);
      setIsLoading(true);
      try {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`);
        const data = await response.json();

        if (data.Response === 'False') {
          setError(data.Error);
        } else {
          setMovie(data);
        }
      } catch (err) {
        setError('Не удалось связаться с сервером');
      } finally {
        setIsLoading(false);
      }
    }

    if (imdbID) fetchMovie();
  }, [imdbID]);

  return (
    <main className="movie-details-page">
      <div className="container">
        <Link to="/" className="movie-details__back">← Ко всем фильмам</Link>
        {isLoading ? (
          <Loader label="Загружаем информацию..." />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          movie && <MovieDetails movie={movie} />
        )}
      </div>
    </main>
  );
}

export default MovieDetailsPage;