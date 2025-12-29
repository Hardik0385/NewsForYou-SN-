import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';

const Header = ({ onSearch }) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <header className="header glass-panel">
            <div className="container header-container">
                {/* Logo */}
                <div className="logo-section" onClick={() => window.location.reload()}>
                    <div className="logo-icon">
                        <span>S</span>
                    </div>
                    <span className="logo-text">
                        Slyder<span>News</span>
                    </span>
                </div>

                {/* Desktop Search */}
                <form onSubmit={handleSubmit} className="search-form desktop-only">
                    <button type="submit" className="search-icon-btn">
                        <Search className="search-icon" size={20} />
                    </button>
                    <input
                        type="text"
                        placeholder="Search for topics, locations & sources"
                        className="search-input"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    {query && (
                        <button
                            type="button"
                            className="clear-btn"
                            onClick={() => {
                                setQuery('');
                                onSearch('');
                            }}
                        >
                            <X size={16} />
                        </button>
                    )}
                </form>

                {/* Mobile Actions */}
                <div className="mobile-actions mobile-only">
                    <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="icon-btn">
                        {isSearchOpen ? <X /> : <Search />}
                    </button>
                </div>
            </div>

            {/* Mobile Search Bar */}
            {isSearchOpen && (
                <div className="mobile-search-panel glass-panel">
                    <form onSubmit={handleSubmit} className="mobile-search-form">
                        <input
                            type="text"
                            placeholder="Search news..."
                            className="search-input full-width"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            autoFocus
                        />
                        {query && (
                            <button
                                type="button"
                                className="mobile-clear-btn"
                                onClick={() => {
                                    setQuery('');
                                    onSearch('');
                                }}
                            >
                                <X size={18} />
                            </button>
                        )}
                    </form>
                </div>
            )}
        </header>
    );
};

export default Header;
