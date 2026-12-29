import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ showLabel = false, className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-2.5 py-2 text-xs font-medium text-[#777873] transition-colors hover:border-[#D5D4CD] hover:text-[#20211F] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#9D9E96] dark:hover:border-[#3A3C35] dark:hover:text-[#F2F1EC] ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {showLabel && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
}
