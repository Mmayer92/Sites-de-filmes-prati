import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Star, Calendar, Clock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getMovieDetails, getPosterUrl, getBackdropUrl } from '../lib/tmdb';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const MovieDetails = ({ favoritesHook }) => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isFavorite, toggleFavorite } = favoritesHook;

  useEffect(() => {
    loadMovieDetails();
  }, [id]);

  const loadMovieDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMovieDetails(id);
      setMovie(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteClick = () => {
    if (movie) {
      toggleFavorite(movie);
    }
  };

  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatCurrency = (amount) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) return <LoadingSpinner message="Carregando detalhes do filme..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return <ErrorMessage message="Filme não encontrado" />;

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getPosterUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const director = movie.credits?.crew?.find(person => person.job === 'Director');
  const mainCast = movie.credits?.cast?.slice(0, 10) || [];

  return (
    <div className="space-y-6">
      {/* Botão Voltar */}
      <Link to="/">
        <Button variant="outline" className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar à Busca</span>
        </Button>
      </Link>

      {/* Hero Section */}
      <div className="relative">
        {backdropUrl && (
          <div className="absolute inset-0 rounded-lg overflow-hidden">
            <img
              src={backdropUrl}
              alt={movie.title}
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>
        )}
        
        <div className="relative z-10 grid md:grid-cols-3 gap-8 p-6">
          {/* Poster */}
          <div className="md:col-span-1">
            <div className="aspect-[2/3] rounded-lg overflow-hidden shadow-lg">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground">Sem imagem</span>
                </div>
              )}
            </div>
          </div>

          {/* Informações Principais */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {movie.title}
              </h1>
              {movie.original_title !== movie.title && (
                <p className="text-lg text-muted-foreground">
                  {movie.original_title}
                </p>
              )}
            </div>

            {/* Metadados */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{releaseYear}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{formatRuntime(movie.runtime)}</span>
              </div>
              
              {movie.vote_average > 0 && (
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{movie.vote_average.toFixed(1)}/10</span>
                  <span className="text-muted-foreground">
                    ({movie.vote_count} votos)
                  </span>
                </div>
              )}
            </div>

            {/* Gêneros */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <Badge key={genre.id} variant="secondary">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Sinopse */}
            {movie.overview && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Sinopse</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {movie.overview}
                </p>
              </div>
            )}

            {/* Botão Favorito */}
            <Button
              onClick={handleFavoriteClick}
              variant={isFavorite(movie.id) ? "default" : "outline"}
              className="flex items-center space-x-2"
            >
              <Heart 
                className={`h-4 w-4 ${isFavorite(movie.id) ? 'fill-current' : ''}`} 
              />
              <span>
                {isFavorite(movie.id) ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Informações Adicionais */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Elenco */}
        {mainCast.length > 0 && (
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Elenco Principal</span>
              </h3>
              <div className="space-y-2">
                {mainCast.map((actor) => (
                  <div key={actor.id} className="flex justify-between">
                    <span className="font-medium">{actor.name}</span>
                    <span className="text-muted-foreground">{actor.character}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detalhes de Produção */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Detalhes de Produção</h3>
            <div className="space-y-3">
              {director && (
                <div>
                  <span className="font-medium">Diretor:</span>
                  <span className="ml-2 text-muted-foreground">{director.name}</span>
                </div>
              )}
              
              {movie.production_companies && movie.production_companies.length > 0 && (
                <div>
                  <span className="font-medium">Produtoras:</span>
                  <span className="ml-2 text-muted-foreground">
                    {movie.production_companies.map(company => company.name).join(', ')}
                  </span>
                </div>
              )}
              
              {movie.production_countries && movie.production_countries.length > 0 && (
                <div>
                  <span className="font-medium">Países:</span>
                  <span className="ml-2 text-muted-foreground">
                    {movie.production_countries.map(country => country.name).join(', ')}
                  </span>
                </div>
              )}
              
              {movie.budget > 0 && (
                <div>
                  <span className="font-medium">Orçamento:</span>
                  <span className="ml-2 text-muted-foreground">
                    {formatCurrency(movie.budget)}
                  </span>
                </div>
              )}
              
              {movie.revenue > 0 && (
                <div>
                  <span className="font-medium">Bilheteria:</span>
                  <span className="ml-2 text-muted-foreground">
                    {formatCurrency(movie.revenue)}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MovieDetails;

