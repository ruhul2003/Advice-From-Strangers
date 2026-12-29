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
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#687B63] dark:text-[#82997B]">
          Topics & Spaces
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-[-0.015em] text-[#20211F] dark:text-[#F2F1EC] sm:text-4xl">
          Every situation has a place.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#777873] dark:text-[#9D9E96]">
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

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-6 dark:border-[#2B2C27] dark:bg-[#1C1D1A] sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-serif text-xl font-medium text-[#20211F] dark:text-[#F2F1EC]">
            Not sure where your question fits?
          </h2>
          <p className="mt-1 text-sm text-[#777873] dark:text-[#9D9E96]">
            Pick the closest space and share what&apos;s on your mind—strangers will meet you
            there.
          </p>
        </div>
        <Link
          to="/share"
          className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-[#687B63] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513] dark:hover:bg-[#93AA8C]"
        >
          <span>Share Your Problem</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
