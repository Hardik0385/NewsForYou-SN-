
// Mock data for initial development

// Mock data for initial development
const MOCK_ARTICLES = [
    {
        source: { id: 'wired', name: 'Wired' },
        author: 'Steven Levy',
        title: 'The AI Revolution Is Just Getting Started',
        description: 'Generative AI is transforming every industry, from coding to creative writing. Here is what comes next.',
        url: 'https://wired.com',
        urlToImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-05T10:00:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'the-verge', name: 'The Verge' },
        author: 'Nilay Patel',
        title: 'SpaceX Launches Starship Successfully',
        description: 'The massive rocket achieved orbit for the first time, marking a major milestone for space exploration.',
        url: 'https://theverge.com',
        urlToImage: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-05T09:30:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'techcrunch', name: 'TechCrunch' },
        author: 'Alex Wilhelm',
        title: 'Startup Funding Hits New Low in Q3',
        description: 'Venture capital investment has cooled significantly as interest rates rise and market uncertainty looms.',
        url: 'https://techcrunch.com',
        urlToImage: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-05T08:45:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'bbc-news', name: 'BBC News' },
        author: 'BBC',
        title: 'Global Climate Summit Reaches Agreement',
        description: 'Nations have agreed to aggressive new targets for carbon reduction by 2030.',
        url: 'https://bbc.com',
        urlToImage: 'https://images.unsplash.com/photo-1569163139599-0f4517e36b51?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T22:15:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'ign', name: 'IGN' },
        author: 'Ryan McCaffrey',
        title: 'Review: The Legend of Zelda: Tears of the Kingdom',
        description: 'A masterpiece that improves on Breath of the Wild in nearly every way.',
        url: 'https://ign.com',
        urlToImage: 'https://images.unsplash.com/photo-1599939571322-792a326991f2?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T18:00:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'bloomberg', name: 'Bloomberg' },
        author: 'Mark Gurman',
        title: 'Apple Plans Major Overhaul for iPad Pro',
        description: 'The new tablets will feature OLED screens and a redesigned Magic Keyboard.',
        url: 'https://bloomberg.com',
        urlToImage: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T14:20:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'reuters', name: 'Reuters' },
        author: 'Reuters',
        title: 'Oil Prices Surge Amidst Global Tensions',
        description: 'Market volatility continues as geopolitical events impact energy supply chains globally.',
        url: 'https://reuters.com',
        urlToImage: 'https://images.unsplash.com/photo-1518133835878-5a93cc3f89e5?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T12:00:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'espn', name: 'ESPN' },
        author: 'Staff',
        title: 'NBA Finals: Heat vs Nuggets Game Preview',
        description: 'An in-depth look at the upcoming decisive game in the NBA finals series.',
        url: 'https://espn.com',
        urlToImage: 'https://images.unsplash.com/photo-1504454172868-958378d38403?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T10:00:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'new-york-times', name: 'New York Times' },
        author: 'Staff',
        title: 'New Health Guidelines for 2024 Released',
        description: 'The CDC has updated its recommendations for daily exercise and nutrition.',
        url: 'https://nytimes.com',
        urlToImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T09:00:00Z',
        content: 'Full article content...'
    },
    {
        source: { id: 'cnn', name: 'CNN' },
        author: 'Staff',
        title: 'Breaking: Major Storm Hits East Coast',
        description: 'Hurricane patterns shift unexpectedly, bringing heavy rain to the coastal regions.',
        url: 'https://cnn.com',
        urlToImage: 'https://images.unsplash.com/photo-1454789476662-53eb23ba5907?auto=format&fit=crop&q=80&w=1000',
        publishedAt: '2023-10-04T08:30:00Z',
        content: 'Full article content...'
    }
];

// Determine if we should use mock data or real API
const USE_MOCK = true;
const API_KEY = ''; // User can fill this in
const BASE_URL = 'https://newsapi.org/v2';

export const fetchTopHeadlines = async () => {
    if (USE_MOCK || !API_KEY) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        return MOCK_ARTICLES;
    }

    try {
        const response = await fetch(`${BASE_URL}/top-headlines?country=us&apiKey=${API_KEY}`);
        const data = await response.json();
        return data.articles;
    } catch (error) {
        console.error("Error fetching news:", error);
        return MOCK_ARTICLES; // Fallback
    }
};

export const searchNews = async (query) => {
    console.log("Searching for:", query);
    // If query is empty/null, return empty or top headlines logic is handled in hook?
    // But if explicitly searching empty, return nothing or all? 
    // Usually searching empty string shouldn't happen via UI due to trim, but let's be safe.
    if (!query) return [];

    if (USE_MOCK || !API_KEY) {
        await new Promise(resolve => setTimeout(resolve, 600));
        const lowerQuery = query.toLowerCase().trim();

        // Return all if query is 'all' or '*' for checking
        if (lowerQuery === 'all' || lowerQuery === '*') return MOCK_ARTICLES;

        const results = MOCK_ARTICLES.filter(article => {
            const titleMatch = article.title && article.title.toLowerCase().includes(lowerQuery);
            const descMatch = article.description && article.description.toLowerCase().includes(lowerQuery);
            const sourceMatch = article.source.name && article.source.name.toLowerCase().includes(lowerQuery);
            const authorMatch = article.author && article.author.toLowerCase().includes(lowerQuery);

            return titleMatch || descMatch || sourceMatch || authorMatch;
        });

        console.log("Found matches:", results.length);
        return results;
    }

    try {
        const response = await fetch(`${BASE_URL}/everything?q=${query}&sortBy=publishedAt&apiKey=${API_KEY}`);
        const data = await response.json();
        return data.articles;
    } catch (error) {
        console.error("Error searching news:", error);
        return [];
    }
};
