import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useFavorites } from './hooks/useFavorites';
import Header from './components/Header';
import SearchPage from './components/SearchPage';
import MovieDetails from './components/MovieDetails';
import FavoritesPage from './components/FavoritesPage';
import './App.css';

function App() {
  const favoritesHook = useFavorites();

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Header favoritesCount={favoritesHook.favorites.length} />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route 
              path="/" 
              element={<SearchPage favoritesHook={favoritesHook} />} 
            />
            <Route 
              path="/movie/:id" 
              element={<MovieDetails favoritesHook={favoritesHook} />} 
            />
            <Route 
              path="/favorites" 
              element={<FavoritesPage favoritesHook={favoritesHook} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

