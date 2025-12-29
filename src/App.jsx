import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import NewsGrid from './components/NewsGrid';
import Footer from './components/Footer';
import { useNews } from './hooks/useNews';

function App() {
  const { loading, heroArticle, articles, search, isSearching, error, currentQuery } = useNews();

  // Scroll to top on search
  useEffect(() => {
    if (isSearching) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isSearching]);

  return (
    <div className="app">
      <Header onSearch={search} />

      <main style={{ minHeight: '100vh' }}>
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        ) : (
          <>
            {!isSearching && heroArticle && <HeroSection article={heroArticle} />}

            <div style={{ paddingTop: isSearching ? '80px' : '0' }}>
              <NewsGrid
                title={isSearching ? `Search Results for "${currentQuery}"` : "Top Stories"}
                articles={articles}
              />
            </div>

            {error && (
              <div className="container" style={{ color: 'red', textAlign: 'center', padding: '40px' }}>
                <p>Something went wrong. Please try again later.</p>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
