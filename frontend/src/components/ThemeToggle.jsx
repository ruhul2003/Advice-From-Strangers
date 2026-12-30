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
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#DDDCD4] bg-[#FFFFFF] px-2.5 py-2 text-xs font-medium text-[#5C5E58] transition-colors hover:border-[#4E6249] hover:text-[#1D1E1C] dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:text-[#B0B2A9] dark:hover:border-[#8FA888] dark:hover:text-[#F4F3EE] ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {showLabel && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
}
