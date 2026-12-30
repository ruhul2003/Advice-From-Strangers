import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
      <Link
        to={`/explore?category=${category.id}`}
        className="group flex h-full flex-col justify-between rounded-[14px] border border-[#DDDCD4] bg-[#FFFFFF] p-5 shadow-subtle transition-all duration-200 hover:border-[#5B6F56] hover:shadow-elevated dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:hover:border-[#8FA888]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7ECE2] text-[#4E6249] transition-colors group-hover:bg-[#5B6F56] group-hover:text-[#FFFFFF] dark:bg-[#272D25] dark:text-[#98B291] dark:group-hover:bg-[#8FA888] dark:group-hover:text-[#141513]">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </div>
          <ArrowUpRight
            className="h-4 w-4 text-[#5C5E58] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4E6249] dark:text-[#B0B2A9] dark:group-hover:text-[#98B291]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-4">
          <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#1D1E1C] dark:text-[#F4F3EE]">
            {label}
          </h3>
          {showDescription && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
              {category.description}
            </p>
          )}
          <p className="mt-1 text-xs font-medium text-[#5C5E58] dark:text-[#B0B2A9]">
            {count} {count === 1 ? 'discussion' : 'discussions'}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
