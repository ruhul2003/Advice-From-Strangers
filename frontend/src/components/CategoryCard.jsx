import { Link } from 'react-router-dom';
import {
  Heart,
  Home,
  Briefcase,
  GraduationCap,
  Sun,
  Users,
  Compass,
  Wallet,
  ArrowUpRight,
} from 'lucide-react';

const ICON_MAP = {
  Heart,
  Home,
  Briefcase,
  GraduationCap,
  Sun,
  Users,
  Compass,
  Wallet,
};

export default function CategoryCard({
  category,
  count = 0,
  useShortLabel = false,
  showDescription = false,
}) {
  const Icon = ICON_MAP[category.icon] || Compass;
  const label = useShortLabel ? category.shortLabel : category.name;

  return (
    <Link
      to={`/explore?category=${category.id}`}
      className="group flex flex-col justify-between rounded-[14px] border border-[#EAE9E4] bg-[#FFFFFF] p-5 transition-all duration-200 hover:border-[#687B63]/50 hover:shadow-subtle dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:hover:border-[#82997B]/50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1EA] text-[#687B63] transition-colors group-hover:bg-[#687B63] group-hover:text-[#FFFFFF] dark:bg-[#242922] dark:text-[#82997B] dark:group-hover:bg-[#82997B] dark:group-hover:text-[#141513]">
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
        </div>
        <ArrowUpRight
          className="h-4 w-4 text-[#777873]/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#687B63] dark:text-[#9D9E96]/60 dark:group-hover:text-[#82997B]"
          aria-hidden="true"
        />
      </div>

      <div className="mt-4">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#20211F] dark:text-[#F2F1EC]">
          {label}
        </h3>
        {showDescription && (
          <p className="mt-1.5 text-sm leading-relaxed text-[#777873] dark:text-[#9D9E96]">
            {category.description}
          </p>
        )}
        <p className="mt-1 text-xs text-[#777873] dark:text-[#9D9E96]">
          {count} {count === 1 ? 'discussion' : 'discussions'}
        </p>
      </div>
    </Link>
  );
}
