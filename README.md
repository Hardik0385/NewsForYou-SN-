# SlyderNews 📰

SlyderNews is a premium, visual-first news aggregator built with **React** and **Vite**. It features a modern glassmorphism design, real-time search filtering, and a responsive layout that looks great on any device.

![SlyderNews Preview](https://via.placeholder.com/800x400?text=SlyderNews+Preview)

## ✨ Features

-   **Premium Aesthetic**: Dark mode UI with glassmorphism blur effects and smooth transitions.
-   **Header & Search**: Sticky header with an interactive search bar. Search by title, source, or author.
-   **Hero Section**: Highlights trending stories with a rich background overlay.
-   **Responsive Grid**: News cards adapt elegantly to mobile, tablet, and desktop screens.
-   **Mock Data Engine**: Includes a robust mock data service for testing without an API key.

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm (v9 or higher)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Hardik0385/NewsForYou-SN-.git
    ```
2.  Navigate to the project folder:
    ```bash
    cd SlyderNews
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔧 Configuration

### Using Real Data (NewsAPI)

By default, the app uses **Mock Data** to showcase the UI without needing an API key. To use real data:

1.  Get a free API Key from [NewsAPI.org](https://newsapi.org).
2.  Open `src/services/newsService.js`.
3.  Set `USE_MOCK = false`.
4.  Paste your key into `const API_KEY = 'YOUR_KEY_HERE'`.

## 🛠️ Built With

-   [React](https://reactjs.org/) - UI Library
-   [Vite](https://vitejs.dev/) - Build Tool
-   [Lucide React](https://lucide.dev/) - Icons
-   [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) - Styling (Variables, Flexbox, Grid)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
