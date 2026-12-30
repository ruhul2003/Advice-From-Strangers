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
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4E6249] dark:text-[#98B291]">
          Topics & Spaces
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-[-0.015em] text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-4xl">
          Every situation has a place.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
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

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#2F312B] dark:bg-[#1C1D1A] sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-serif text-xl font-medium text-[#1D1E1C] dark:text-[#F4F3EE]">
            Not sure where your question fits?
          </h2>
          <p className="mt-1 text-sm text-[#5C5E58] dark:text-[#B0B2A9]">
            Pick the closest space and share what&apos;s on your mind—strangers will meet you
            there.
          </p>
        </div>
        <Link
          to="/share"
          className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-[#4E6249] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3F503B] dark:bg-[#8FA888] dark:text-[#141513] dark:hover:bg-[#A3BA9C]"
        >
          <span>Share Your Problem</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
