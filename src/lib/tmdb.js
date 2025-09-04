import axios from 'axios';

// Configuração da API TMDB
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = 'c5865d6e1a44a70aacf8e8a8a0d6bd95'; // Chave fornecida pelo usuário
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Instância do axios configurada para TMDB
export const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: 'pt-BR'
  }
});

// Funções utilitárias para URLs de imagens
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

export const getPosterUrl = (path) => getImageUrl(path, 'w500');
export const getBackdropUrl = (path) => getImageUrl(path, 'w1280');

// Funções da API
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await tmdbApi.get('/search/movie', {
      params: { query, page }
    });
    return response.data;
  } catch (error) {
    throw new Error('Erro ao buscar filmes: ' + error.message);
  }
};

export const getMovieDetails = async (movieId) => {
  try {
    const response = await tmdbApi.get(`/movie/${movieId}`, {
      params: {
        append_to_response: 'credits,videos'
      }
    });
    return response.data;
  } catch (error) {
    throw new Error('Erro ao buscar detalhes do filme: ' + error.message);
  }
};

export const getPopularMovies = async (page = 1) => {
  try {
    const response = await tmdbApi.get('/movie/popular', {
      params: { page }
    });
    return response.data;
  } catch (error) {
    throw new Error('Erro ao buscar filmes populares: ' + error.message);
  }
};

