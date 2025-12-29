import { useState, useEffect, useCallback } from 'react';
import { fetchTopHeadlines, searchNews } from '../services/newsService';

export const useNews = () => {
    const [loading, setLoading] = useState(true);
    const [heroArticle, setHeroArticle] = useState(null);
    const [articles, setArticles] = useState([]);
    const [error, setError] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [currentQuery, setCurrentQuery] = useState('');

    const loadHeadlines = useCallback(async () => {
        setLoading(true);
        setIsSearching(false);
        try {
            const data = await fetchTopHeadlines();
            if (data && data.length > 0) {
                setHeroArticle(data[0]);
                setArticles(data.slice(1));
            } else {
                setHeroArticle(null);
                setArticles([]);
            }
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const search = useCallback(async (query) => {
        setCurrentQuery(query);
        if (!query) {
            loadHeadlines();
            return;
        }

        setLoading(true);
        setIsSearching(true);
        try {
            const data = await searchNews(query);
            setArticles(data);
            setHeroArticle(null); // No hero in search mode usually, or keep it? Better hide/change.
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, [loadHeadlines]);

    useEffect(() => {
        loadHeadlines();
    }, [loadHeadlines]);

    return {
        loading,
        heroArticle,
        articles,
        error,
        search,
        isSearching,
        currentQuery
    };
};
