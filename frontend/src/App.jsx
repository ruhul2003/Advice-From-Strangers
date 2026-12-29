import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { DiscussionProvider } from './context/DiscussionContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Categories from './pages/Categories';
import DiscussionDetails from './pages/DiscussionDetails';
import ShareProblem from './pages/ShareProblem';
import HowItWorks from './pages/HowItWorks';
import NotFound from './pages/NotFound';

function ThemedToaster() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: isDark ? '#1C1D1A' : '#FFFFFF',
          color: isDark ? '#F2F1EC' : '#20211F',
          border: `1px solid ${isDark ? '#2B2C27' : '#EAE9E4'}`,
          borderRadius: '12px',
          fontSize: '13px',
          boxShadow: '0 8px 24px -6px rgba(32, 33, 31, 0.12)',
        },
        success: {
          iconTheme: {
            primary: isDark ? '#82997B' : '#687B63',
            secondary: isDark ? '#141513' : '#FFFFFF',
          },
        },
      }}
    />
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <DiscussionProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/discussion/:id" element={<DiscussionDetails />} />
                <Route path="/share" element={<ShareProblem />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
            <ThemedToaster />
          </BrowserRouter>
        </DiscussionProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
