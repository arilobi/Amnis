
import { BrowserRouter, Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import MainPage from "./pages/MainPage";
import ScrollToTop from "./components/layout/ScrollToTop";
import MainLayout from "./components/layout/MainLayout";

import SearchPage from "./pages/SearchPage";
import GenresPage from "./pages/GenresPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import MovieReviewsPage from "./pages/MovieReviewsPage";

import ProfileGate from "./components/auth/ProfileGate";
import WatchlistPage from "./pages/WatchlistPage";
import ProfileReviewsPage from "./pages/ProfileReviewsPage";
import SettingsPage from "./pages/SettingsPage";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* Authentication pages - no MainLayout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main application layout */}
        <Route element={<MainLayout />}>
          <Route path="/mainpage" element={<MainPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/genres" element={<GenresPage />} />
          <Route path="/settings" element={<SettingsPage />} />

          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route
            path="/movie/:id/reviews"
            element={<MovieReviewsPage />}
          />

          <Route path="/profile" element={<ProfileGate />} />
          <Route
            path="/profile/watchlist"
            element={<WatchlistPage />}
          />
          <Route
            path="/profile/reviews"
            element={<ProfileReviewsPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
