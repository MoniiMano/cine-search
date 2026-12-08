# 🎬 CineSearch - Professional Movie Search Application

A modern, production-ready movie search application built with **React**, **Tailwind CSS v4**, and **Framer Motion**. Features real-time search, advanced filtering, favorites management, and infinite scroll with a stunning UI/UX.

![Made with React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3-38B2AC?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-15.0-FF0055?style=flat-square&logo=framer)

## ✨ Features

### Core Functionality
- 🔍 **Real-time Search** - Debounced search with OMDB API integration
- 🎯 **Advanced Filters** - Filter by movie type (Movie/Series/Episode) and year
- ❤️ **Favorites System** - Save and manage your favorite movies (sessionStorage)
- ♾️ **Infinite Scroll** - Seamless pagination with Intersection Observer
- 📱 **Responsive Design** - Mobile-first approach, works on all devices
- 🎨 **Smooth Animations** - Framer Motion for buttery transitions
- 🌙 **Rich Color Scheme** - Deep Graphite, Soft Cloud White, Sunshine Yellow

### Technical Excellence
- 🏗️ **Clean Architecture** - Organized folder structure following industry best practices
- ♻️ **Reusable Components** - Atomic design pattern with 20+ components
- 🎣 **Custom Hooks** - 6 specialized hooks for business logic
- ⚡ **Performance Optimized** - React.memo, useCallback, useMemo, lazy loading
- 🛡️ **Error Handling** - Comprehensive error boundaries and user feedback
- 🔒 **Type Safety** - Consistent prop handling with forwardRef
- ♿ **Accessibility** - ARIA labels, keyboard navigation, focus management

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- OMDB API key ([Get one free here](https://www.omdbapi.com/apikey.aspx))

### Installation

1. **Clone or download the project**
```bash
cd movie-search
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API Key**
```bash
# Copy the example env file
copy .env.example .env

# Edit .env and add your OMDB API key
VITE_OMDB_API_KEY=your_api_key_here
```

4. **Start development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:5173
```

## 📁 Project Structure

```
movie-search/
├── src/
│   ├── components/
│   │   ├── ui/              # Atomic UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Spinner.jsx
│   │   │   ├── Select.jsx
│   │   │   └── IconButton.jsx
│   │   ├── features/        # Feature-specific components
│   │   │   ├── SearchBar.jsx
│   │   │   ├── MovieCard.jsx
│   │   │   ├── MovieGrid.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   └── LoadMoreTrigger.jsx
│   │   └── layout/          # Layout components
│   │       ├── Header.jsx
│   │       ├── Container.jsx
│   │       ├── EmptyState.jsx
│   │       ├── Footer.jsx
│   │       └── ErrorBoundary.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useDebounce.js
│   │   ├── useMovieSearch.js
│   │   ├── useFavorites.js
│   │   ├── useIntersectionObserver.js
│   │   ├── useLocalStorage.js
│   │   └── useMediaQuery.js
│   ├── services/            # API and storage services
│   │   ├── api.js
│   │   └── storage.js
│   ├── constants/           # App constants
│   │   ├── api.js
│   │   └── app.js
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles + Tailwind
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Design System

### Color Palette
- **Deep Graphite** (#1C1920) - Primary background
- **Soft Cloud White** (#F2E4E1) - Text and accents
- **Sunshine Yellow** (#FFC028) - Primary action color

### Component Library
All components are built with:
- Multiple variants (primary, secondary, outline, ghost)
- Responsive sizes (small, medium, large)
- Loading and disabled states
- Hover and focus animations
- Accessibility features

## 🛠️ Tech Stack

### Core
- **React 19.3** - UI library
- **Vite 8.4** - Build tool
- **Tailwind CSS 4.3** - Utility-first CSS framework

### UI/UX
- **Framer Motion 15.0** - Animation library
- **Lucide React** - Icon system

### API
- **OMDB API** - Movie database

### Development
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## 📚 Key Concepts

### Custom Hooks
- `useDebounce` - Debounces input values to reduce API calls
- `useMovieSearch` - Manages search state, filters, and pagination
- `useFavorites` - Handles favorite movies with sessionStorage
- `useIntersectionObserver` - Infinite scroll implementation
- `useMediaQuery` - Responsive breakpoint detection

### Performance Optimizations
- **React.memo** - Prevents unnecessary re-renders
- **useCallback** - Memoizes callback functions
- **useMemo** - Memoizes computed values
- **Lazy Image Loading** - Progressive image loading
- **Debounced Search** - Reduces API requests
- **Intersection Observer** - Efficient infinite scroll

### State Management
- Local state with `useState`
- Memoized selectors with `useMemo`
- Optimized callbacks with `useCallback`
- Session storage persistence

## 🎯 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

This is a learning project showcasing React best practices. Feel free to fork and modify for your needs!

## 🙏 Acknowledgments

- Movie data provided by [OMDb API](https://www.omdbapi.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**
