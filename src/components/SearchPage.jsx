import { useState, useEffect } from 'react';
import { searchMovies, getPopularMovies } from '../lib/tmdb';
import SearchBar from './SearchBar';
import MovieGrid from './MovieGrid';
import Pagination from './Pagination';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const SearchPage = ({ favoritesHook }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);

  // Carregar filmes populares na inicialização
  useEffect(() => {
    loadPopularMovies();
  }, []);

  const loadPopularMovies = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPopularMovies(page);
      setMovies(data.results);
      setTotalPages(data.total_pages);
      setTotalResults(data.total_results);
      setCurrentPage(page);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query, page = 1) => {
    if (!query.trim()) {
      loadPopularMovies(page);
      setSearchQuery('');
      return;
    }

    setLoading(true);
    setError(null);
    setSearchQuery(query);
    
    try {
      const data = await searchMovies(query, page);
      setMovies(data.results);
      setTotalPages(data.total_pages);
      setTotalResults(data.total_results);
      setCurrentPage(page);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (searchQuery) {
      handleSearch(searchQuery, page);
    } else {
      loadPopularMovies(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Descubra Filmes Incríveis
        </h2>
        <p className="text-muted-foreground">
          Busque por seus filmes favoritos ou explore os mais populares
        </p>
      </div>

      <SearchBar onSearch={handleSearch} />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          {movies.length > 0 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-foreground">
                  {searchQuery ? `Resultados para "${searchQuery}"` : 'Filmes Populares'}
                </h3>
                <span className="text-sm text-muted-foreground">
                  {totalResults} resultados encontrados
                </span>
              </div>
              
              <MovieGrid movies={movies} favoritesHook={favoritesHook} />
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>
          )}

          {!loading && movies.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                Nenhum filme encontrado para "{searchQuery}"
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Tente buscar com outros termos
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchPage;

