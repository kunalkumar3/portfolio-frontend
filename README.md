# Frontend - MERN Stack Portfolio

Modern React portfolio application with AI-powered chat assistant.

## Tech Stack

- **React 19.2.3** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Google Gemini AI** - Chat assistant

## Setup

**Prerequisites:** Node.js (v18 or higher)

1. Install dependencies:
```bash
npm install
```

2. Set environment variables:
   - Create `.env.local` in the **root directory** (parent folder) with:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── App.tsx              # Main application component
├── index.tsx            # React entry point
├── index.html           # HTML template
├── index.css            # Global styles
├── constants.ts         # Portfolio data
├── types.ts             # TypeScript interfaces
├── services/            # Service files
│   └── geminiService.ts # Google Gemini AI integration
├── public/              # Static assets
└── package.json         # Dependencies
``` 
