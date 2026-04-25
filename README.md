# FitNex — Smart Fitness & Nutrition Dashboard

FitNex is a premium, high-performance static React application designed for personalized fitness tracking and nutrition planning. 

## 🚀 Key Features

- **Personalized Dashboard**: Real-time tracking of daily calories, protein, carbohydrates, and fats.
- **AI Coach (Vision)**: Real-time exercise form correction using computer vision (MediaPipe) directly in the browser.
- **Smart Diet Planning**: Categorized meal plans (Breakfast, Lunch, Dinner, Snacks) with easy swapping functionality.
- **Dynamic Onboarding**: Multi-step setup process to tailor the experience to your physical stats and fitness goals.
- **Premium UI**: Sleek dark-mode aesthetic with neon accents, responsive layouts, and smooth animations.

## 🛠️ Technical Stack

- **Frontend**: React 19 + Vite
- **Styling**: Vanilla CSS (Modern CSS variables & Grid/Flexbox)
- **Computer Vision**: MediaPipe (loaded via CDN for zero-latency performance)
- **Routing**: React Router v7
- **Persistence**: Simulated via Browser `localStorage` (No backend required)

## 📦 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 📂 Project Structure

- `src/components`: Reusable UI components (Navbar, Footer, StatCards, etc.)
- `src/pages`: Main application pages (Home, Dashboard, AI Camera, Setup)
- `src/services`: Mock service layer handling "API" calls to localStorage.
- `src/context`: Authentication and global state management.
- `src/utils`: Business logic and utility functions.

## 📝 Note on AI Models

To keep the repository lightweight, this project utilizes MediaPipe models via Google's CDN. No heavy machine learning binary files are stored in the source code, ensuring fast clones and simple deployments.
