import React from 'react';
import NewsCard from './NewsCard';

const NewsGrid = ({ title, articles }) => {
    if (!articles || articles.length === 0) {
        return (
            <div className="container section-container">
                <h2 className="section-title">{title}</h2>
                <div className="empty-state">
                    <p>No news found.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container section-container">
            <h2 className="section-title">{title}</h2>
            <div className="news-grid">
                {articles.map((article, index) => (
                    <NewsCard key={`${article.title}-${index}`} article={article} />
                ))}
            </div>
        </div>
    );
};

export default NewsGrid;
