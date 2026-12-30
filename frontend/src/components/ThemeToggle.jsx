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
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] px-2.5 py-2 text-xs font-medium text-[#5E516E] transition-colors hover:border-[#30263A] hover:text-[#30263A] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#C4B9D2] dark:hover:border-[#B5A3CC] dark:hover:text-[#F7F5FA] ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {showLabel && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
}
