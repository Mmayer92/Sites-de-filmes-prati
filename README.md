# Movie Search - Aplicação de Busca de Filmes

Uma aplicação React moderna e responsiva para buscar filmes, visualizar detalhes e gerenciar uma lista de favoritos usando a API do TMDB.

## 🎬 Funcionalidades

### ✅ Funcionalidades Implementadas

1. **Página de Busca**
   - Campo de texto para buscar filmes
   - Exibição de filmes populares por padrão
   - Lista de resultados com pôster, título, ano e avaliação
   - Botão para ver detalhes de cada filme

2. **Paginação**
   - Navegação completa entre páginas de resultados
   - Controles de "Anterior" e "Próximo"
   - Numeração de páginas com navegação direta
   - Indicador do total de resultados encontrados

3. **Página de Detalhes**
   - Informações completas do filme (diretor, elenco, sinopse, avaliação)
   - Pôster e imagem de fundo do filme
   - Detalhes de produção (orçamento, bilheteria, países)
   - Gêneros do filme
   - Elenco principal com personagens

4. **Lista de Favoritos**
   - Botão para adicionar/remover filmes dos favoritos
   - Persistência em localStorage
   - Página dedicada para visualizar favoritos
   - Contador de favoritos no header
   - Estado visual diferenciado para filmes favoritos

5. **Tratamento de Erros & Loading**
   - Indicadores de carregamento durante requisições
   - Mensagens de erro amigáveis
   - Estados de loading personalizados
   - Feedback visual para todas as ações

## 🚀 Tecnologias Utilizadas

- **React 19** - Framework principal
- **React Router DOM** - Roteamento
- **Axios** - Requisições HTTP
- **Tailwind CSS** - Estilização
- **Shadcn/UI** - Componentes de interface
- **Lucide React** - Ícones
- **Vite** - Build tool e dev server
- **TMDB API** - Base de dados de filmes

## 📁 Estrutura do Projeto

```
movie-search-app/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx       # Cabeçalho da aplicação
│   │   ├── SearchPage.jsx   # Página principal de busca
│   │   ├── SearchBar.jsx    # Barra de busca
│   │   ├── MovieGrid.jsx    # Grade de filmes
│   │   ├── MovieCard.jsx    # Card individual do filme
│   │   ├── MovieDetails.jsx # Página de detalhes
│   │   ├── FavoritesPage.jsx# Página de favoritos
│   │   ├── Pagination.jsx   # Controles de paginação
│   │   ├── LoadingSpinner.jsx # Indicador de loading
│   │   └── ErrorMessage.jsx # Mensagens de erro
│   ├── hooks/
│   │   └── useFavorites.js  # Hook para gerenciar favoritos
│   ├── lib/
│   │   └── tmdb.js          # Configuração e funções da API
│   ├── App.jsx              # Componente principal
│   └── main.jsx             # Ponto de entrada
├── public/                  # Arquivos estáticos
├── package.json             # Dependências e scripts
└── README.md               # Documentação
```

## 🛠️ Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- pnpm (ou npm/yarn)

### Instalação e Execução

1. **Clone o repositório** (se aplicável)
   ```bash
   git clone <url-do-repositorio>
   cd movie-search-app
   ```

2. **Instale as dependências**
   ```bash
   pnpm install
   ```

3. **Execute o servidor de desenvolvimento**
   ```bash
   pnpm run dev
   ```

4. **Acesse a aplicação**
   - Abra o navegador em `http://localhost:5173`

### Scripts Disponíveis

- `pnpm run dev` - Inicia o servidor de desenvolvimento
- `pnpm run build` - Gera build de produção
- `pnpm run preview` - Visualiza o build de produção
- `pnpm run lint` - Executa o linter

## 🎨 Interface e Design

- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Tema Moderno**: Interface limpa e moderna usando Tailwind CSS
- **Componentes Reutilizáveis**: Arquitetura modular com componentes bem definidos
- **Feedback Visual**: Estados de loading, hover effects e transições suaves
- **Acessibilidade**: Componentes acessíveis com suporte a teclado

## 🔧 Configuração da API

A aplicação usa a API do TMDB (The Movie Database) com uma chave pública de exemplo. Para uso em produção, recomenda-se:

1. Criar uma conta no [TMDB](https://www.themoviedb.org/)
2. Obter sua própria chave de API
3. Substituir a chave no arquivo `src/lib/tmdb.js`

## 📱 Funcionalidades Detalhadas

### Busca de Filmes
- Busca em tempo real na base de dados do TMDB
- Suporte a busca em português e inglês
- Fallback para filmes populares quando não há termo de busca

### Sistema de Favoritos
- Armazenamento local usando localStorage
- Sincronização automática entre abas do navegador
- Interface intuitiva com ícones de coração
- Contador visual no header

### Paginação Inteligente
- Navegação eficiente entre milhares de resultados
- Controles adaptativos baseados na página atual
- Scroll automático para o topo ao mudar de página

### Detalhes Completos
- Integração com múltiplos endpoints da API TMDB
- Informações de elenco, direção e produção
- Dados financeiros (orçamento e bilheteria)
- Imagens de alta qualidade

## 🚀 Próximos Passos (Melhorias Futuras)

- [ ] Implementar filtros avançados (gênero, ano, avaliação)
- [ ] Adicionar trailers dos filmes
- [ ] Sistema de avaliação pessoal
- [ ] Compartilhamento de listas de favoritos
- [ ] Modo escuro/claro
- [ ] Busca por pessoa (ator/diretor)
- [ ] Recomendações baseadas em favoritos

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e demonstrativos.

---

**Desenvolvido com ❤️ usando React e TMDB API**

