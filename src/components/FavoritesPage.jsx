import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MovieGrid from './MovieGrid';

const FavoritesPage = ({ favoritesHook }) => {
  const { favorites } = favoritesHook;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/">
            <Button variant="outline" size="sm" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Voltar</span>
            </Button>
          </Link>
          
          <div className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-red-500 fill-current" />
            <h1 className="text-3xl font-bold text-foreground">Meus Favoritos</h1>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          {favorites.length} {favorites.length === 1 ? 'filme' : 'filmes'}
        </div>
      </div>

      {/* Conteúdo */}
      {favorites.length > 0 ? (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Aqui estão todos os filmes que você marcou como favoritos.
          </p>
          <MovieGrid movies={favorites} favoritesHook={favoritesHook} />
        </div>
      ) : (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Nenhum favorito ainda
          </h2>
          <p className="text-muted-foreground mb-6">
            Comece a explorar filmes e adicione seus favoritos clicando no ícone de coração.
          </p>
          <Link to="/">
            <Button>
              Explorar Filmes
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;

