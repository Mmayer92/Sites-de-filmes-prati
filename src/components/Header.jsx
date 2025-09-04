import { Link } from 'react-router-dom';
import { Film, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = ({ favoritesCount = 0 }) => {
  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Film className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Movie Search</h1>
          </Link>
          
          <nav className="flex items-center space-x-4">
            <Link to="/">
              <Button variant="ghost">
                Buscar Filmes
              </Button>
            </Link>
            <Link to="/favorites">
              <Button variant="ghost" className="flex items-center space-x-2">
                <Heart className="h-4 w-4" />
                <span>Favoritos</span>
                {favoritesCount > 0 && (
                  <span className="bg-primary text-primary-foreground rounded-full px-2 py-1 text-xs">
                    {favoritesCount}
                  </span>
                )}
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

