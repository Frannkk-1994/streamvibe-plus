# 🎬 StreamVibe+

![StreamVibe+](https://img.shields.io/badge/StreamVibe+-Platform-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-4-green)
![Axios](https://img.shields.io/badge/Axios-HTTP-yellow)

![Hero Image](img/Hero_img.png)

**🚀 [Live Demo](https://frannkk-1994.github.io/streamvibe-plus/)**  
**📂 [GitHub Repository](https://github.com/Frannkk-1994/streamvibe-plus)**

A professional, pixel-perfect streaming platform built with modern web technologies. This project demonstrates advanced React development skills with a focus on user experience, performance, and responsive design.

## 📝 Available Languages
- [English README](./README.md) (this file)
- [Spanish README](./README_ES.md)

## ✨ Features

### 🎯 Complete Streaming Platform UI
- **Landing Page**: Hero section with featured content and call-to-action
- **Movies**: Browse, filter by genre, and search movies
- **Real-time Search**: Instant search with routing and results
- **Video Player**: Watch real YouTube trailers with multiple video support
- **User Authentication**: Complete login/signup forms with validation
- **Detail Pages**: Rich movie and TV show detail pages with cast, trailers, and similar content

### 🎥 Advanced Video Features
- **YouTube Trailer Integration**: Real trailers from TMDB API
- **Multiple Video Support**: Browse different trailers and teasers
- **Play Button Overlays**: Hover-to-play on desktop, always visible on mobile
- **Related Content**: Shows similar movies/shows in video player
- **Responsive Video Player**: Optimized for all screen sizes

### 📱 Responsive Design
- **Desktop**: Full-featured navigation with hover effects
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly interface
- **Adaptive**: Smooth transitions between breakpoints

### 🎨 Modern UI/UX
- **StreamVibe+ Brand Colors**: Custom color scheme
- **Smooth Animations**: CSS-powered transitions
- **Loading States**: Loading indicators
- **Interactive Elements**: Hover effects, micro-interactions

### 🚀 Technical Excellence
- **React 18**: Latest React features and patterns
- **Vite**: Lightning-fast development and builds
- **Axios**: HTTP client for API calls
- **Production Ready**: Optimized builds

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **API**: The Movie Database (TMDB)
- **Video**: YouTube Embed API

## 🚦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- TMDB API key (free at [themoviedb.org](https://www.themoviedb.org/settings/api))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Frannkk-1994/streamvibe-plus.git
   cd streamvibe-plus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
streamvibe-plus/
├── img/                      # Image assets
│   └── Hero_img.png         # Hero image for README
├── public/                   # Static public assets
├── src/                      # Source code
│   ├── components/          # Reusable UI components
│   │   ├── AuthModal/       # Authentication modal
│   │   │   ├── AuthModal.jsx
│   │   │   └── AuthModal.module.css
│   │   ├── ContentRow/      # Movie content rows
│   │   │   ├── ContentRow.jsx
│   │   │   └── ContentRow.module.css
│   │   ├── Header/          # Navigation header
│   │   │   ├── Header.jsx
│   │   │   └── Header.module.css
│   │   ├── HeroSection/     # Hero banner section
│   │   │   ├── HeroSection.jsx
│   │   │   └── HeroSection.module.css
│   │   ├── MovieCard/       # Individual movie cards
│   │   │   ├── MovieCard.jsx
│   │   │   └── MovieCard.module.css
│   │   ├── SearchModal/     # Search functionality
│   │   │   ├── SearchModal.jsx
│   │   │   └── SearchModal.module.css
│   │   └── VideoPlayer/     # Video playback component
│   │       ├── VideoPlayer.jsx
│   │       └── VideoPlayer.module.css
│   ├── pages/               # Page-level components
│   │   ├── CategoryPage/    # Category browsing page
│   │   │   ├── CategoryPage.jsx
│   │   │   └── CategoryPage.module.css
│   │   ├── DebugPage/       # Debug information page
│   │   │   ├── DebugPage.jsx
│   │   │   └── DebugPage.module.css
│   │   └── TestPage/        # API testing page
│   │       ├── TestPage.jsx
│   │       └── TestPage.module.css
│   ├── utils/               # Utility functions
│   │   └── api.js          # API configuration and calls
│   ├── constants/           # Application constants
│   │   └── config.js       # API keys and configuration
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── README.md               # Project documentation (English)
└── README_ES.md            # Project documentation (Spanish)
```

## 🎨 Design System

### Color Palette
- **Primary**: `#007bff` (StreamVibe Blue)
- **Secondary**: `#0056b3` (Dark Blue)
- **Background**: `#0a0a0a` (Black)
- **Surface**: `#1a1a1a` (Dark Gray)
- **Text**: `#ffffff` (White)

### Typography
- **Font Family**: Inter
- **Headings**: 700-900 weight
- **Body**: 400-500 weight

## 📄 License

This project is for educational and demonstration purposes only. It is not affiliated with, endorsed by, or connected to any major streaming platform.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Frannkk-1994/streamvibe-plus/issues).

## 📧 Contact

**Frank** - [@Frannkk-1994](https://github.com/Frannkk-1994)

**Project Link**: [https://github.com/Frannkk-1994/streamvibe-plus](https://github.com/Frannkk-1994/streamvibe-plus)

---

**Built with ❤️ as a demonstration of modern React development practices**

### Show your support

Give a ⭐️ if this project helped you!