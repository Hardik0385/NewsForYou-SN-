import React from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';

const NewsCard = ({ article }) => {
    // Format date relative
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    return (
        <div className="news-card">
            {/* Image Container */}
            <div className="news-card-image-container">
                <img
                    src={article.urlToImage || 'https://via.placeholder.com/400x200?text=News'}
                    alt={article.title}
                    className="news-card-image"
                />
                <div className="image-overlay"></div>
                <div className="news-badge">
                    <span>{article.source.name}</span>
                </div>
            </div>

            {/* Content */}
            <div className="news-card-content">
                <h3 className="news-title">
                    {article.title}
                </h3>
                <p className="news-description">
                    {article.description}
                </p>

                <div className="news-footer">
                    <div className="news-time">
                        <Clock size={14} />
                        <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="read-more-link"
                        onClick={(e) => e.stopPropagation()}
                    >
                        Read <ArrowUpRight size={14} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
