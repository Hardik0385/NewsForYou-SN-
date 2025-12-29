import React from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';

const HeroSection = ({ article }) => {
    if (!article) return null;

    return (
        <div className="hero-section">
            <div className="hero-bg-container">
                <img
                    src={article.urlToImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1600'}
                    alt="Hero background"
                    className="hero-bg-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="container hero-content-container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <TrendingUp size={16} />
                        <span>Trending Now</span>
                    </div>

                    <h1 className="hero-title">{article.title}</h1>
                    <p className="hero-description">{article.description}</p>

                    <button className="read-now-btn" onClick={() => window.open(article.url, '_blank')}>
                        Read Full Story <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
