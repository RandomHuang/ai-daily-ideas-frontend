# AI Daily Ideas - Frontend

Frontend application for AI Daily Ideas platform built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Backend API running on `http://localhost:3000`

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Application will start on `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **react-router-dom** - Routing
- **Zustand** - State management
- **i18next** - Internationalization
- **Lucide React** - Icons

## 🌐 Internationalization

Supported languages:
- English (default)
- 中文 (Chinese)

Language files are located in `src/locales/`.

## 📁 Project Structure

```
src/
├── components/     # Reusable components
├── pages/         # Page components
├── store/         # Zustand stores
├── locales/       # i18n translations
├── i18n.ts        # i18n configuration
├── App.tsx        # Main app component
├── main.tsx       # Entry point
└── index.css      # Global styles
```

## 🔐 Authentication

Authentication is handled via OAuth (GitHub/Google) through the backend API. The frontend receives a JWT token and stores it in localStorage.

## 📦 Deployment

This frontend is designed to be deployed on Zeabur:

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set environment variables
5. Deploy automatically on push

## 🎨 UI Components

This project uses custom components with Tailwind CSS. For future enhancements, consider adding shadcn/ui components.

## 📝 License

ISC
