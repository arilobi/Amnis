import GenreShowcase from "../components/movies/GenreShowcase";
import MainHero from "../components/movies/MainHero";
import GenreMovieSection from "../components/movies/GenreMovieSection";
import { trendingByGenre } from "../data/trendingMovies.js";

function MainPage() {
  return (
    <main className="min-h-screen bg-[#100713]">
      <MainHero />
      <GenreShowcase />

      {trendingByGenre.map((genre) => (
        <GenreMovieSection
          key={genre.id}
          title={genre.title}
          movies={genre.movies}
        />
      ))}
    </main>
  );
}

export default MainPage;