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
        className="group flex h-full flex-col justify-between rounded-[14px] border border-[#E2DCEB] bg-[#FFFFFF] p-5 shadow-subtle transition-all duration-200 hover:border-[#30263A] hover:shadow-elevated dark:border-[#382D44] dark:bg-[#221B2B] dark:hover:border-[#B5A3CC]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE5F0] text-[#30263A] transition-colors group-hover:bg-[#30263A] group-hover:text-[#FFFFFF] dark:bg-[#30263A] dark:text-[#B5A3CC] dark:group-hover:bg-[#B5A3CC] dark:group-hover:text-[#18131E]">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </div>
          <ArrowUpRight
            className="h-4 w-4 text-[#5E516E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#30263A] dark:text-[#C4B9D2] dark:group-hover:text-[#B5A3CC]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-4">
          <h3 className="text-base font-semibold tracking-[-0.01em] text-[#30263A] dark:text-[#F7F5FA]">
            {label}
          </h3>
          {showDescription && (
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
              {category.description}
            </p>
          )}
          <p className="mt-1 text-xs font-medium text-[#5E516E] dark:text-[#C4B9D2]">
            {count} {count === 1 ? 'discussion' : 'discussions'}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
