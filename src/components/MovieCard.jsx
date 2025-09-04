import { Link } from 'react-router-dom';
import { Heart, Star, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { getPosterUrl } from '../lib/tmdb';

const MovieCard = ({ movie, favoritesHook }) => {
  const { isFavorite, toggleFavorite } = favoritesHook;
  const posterUrl = getPosterUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <Link to={`/movie/${movie.id}`}>
        <div className="relative">
          <div className="aspect-[2/3] overflow-hidden">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">Sem imagem</span>
              </div>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className={`absolute top-2 right-2 p-2 rounded-full ${
              isFavorite(movie.id) 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-black/50 text-white hover:bg-black/70'
            }`}
            onClick={handleFavoriteClick}
          >
            <Heart 
              className={`h-4 w-4 ${isFavorite(movie.id) ? 'fill-current' : ''}`} 
            />
          </Button>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link to={`/movie/${movie.id}`}>
          <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Calendar className="h-3 w-3" />
            <span>{releaseYear}</span>
          </div>
          
          {movie.vote_average > 0 && (
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{movie.vote_average.toFixed(1)}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Link to={`/movie/${movie.id}`} className="w-full">
          <Button variant="outline" size="sm" className="w-full">
            Ver Detalhes
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default MovieCard;

