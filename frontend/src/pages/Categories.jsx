import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useDiscussions } from '../context/DiscussionContext';
import CategoryCard from '../components/CategoryCard';

export default function Categories() {
  const { discussions } = useDiscussions();

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const disc of discussions) {
      counts[disc.category] = (counts[disc.category] || 0) + 1;
    }
    return counts;
  }, [discussions]);

  return (
    <div className="w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-14 xl:px-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88769F] dark:text-[#B5A3CC]">
          Topics & Spaces
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[#30263A] dark:text-[#F7F5FA] sm:text-4xl">
          Every situation has a place.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
          Choose a topic to read how others are navigating similar crossroads, or start a
          conversation of your own.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            count={categoryCounts[category.id] || 0}
            showDescription
          />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
            Not sure where your question fits?
          </h2>
          <p className="mt-1 text-sm text-[#5E516E] dark:text-[#C4B9D2]">
            Pick the closest space and share what&apos;s on your mind—strangers will meet you
            there.
          </p>
        </div>
        <Link
          to="/share"
          className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-[#30263A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
        >
          <span>Share Your Problem</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
