import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import { useDiscussions } from '../context/DiscussionContext';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import DiscussionCard from '../components/DiscussionCard';
import CategoryCard from '../components/CategoryCard';
import SectionHeading from '../components/SectionHeading';
import { countTotalResponses, formatRelativeTime } from '../utils/formatters';

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.35, ease: 'easeOut' },
};

const STEPS = [
  {
    number: '01',
    title: 'Share Freely',
    description: 'Tell your story without revealing who you are.',
  },
  {
    number: '02',
    title: 'Hear Different Perspectives',
    description: 'Get honest opinions and advice from people around the world.',
  },
  {
    number: '03',
    title: 'Find Your Clarity',
    description: "Explore different viewpoints and decide what's right for you.",
  },
];

export default function Home() {
  const { discussions } = useDiscussions();

  const featuredDiscussion = useMemo(
    () => discussions.find((d) => d.featured) || discussions[0],
    [discussions]
  );

  // Showcase a balanced selection across all 8 categories on Home
  const trendingDiscussions = useMemo(() => {
    const others = discussions.filter((d) => d.id !== featuredDiscussion?.id);
    const seenCategories = new Set();
    const diverse = [];

    for (const item of others) {
      if (!seenCategories.has(item.category)) {
        seenCategories.add(item.category);
        diverse.push(item);
      }
      if (diverse.length >= 6) break;
    }

    if (diverse.length < 6) {
      for (const item of others) {
        if (!diverse.some((d) => d.id === item.id)) {
          diverse.push(item);
        }
        if (diverse.length >= 6) break;
      }
    }

    return diverse;
  }, [discussions, featuredDiscussion]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const disc of discussions) {
      counts[disc.category] = (counts[disc.category] || 0) + 1;
    }
    return counts;
  }, [discussions]);

  const featuredCategory = featuredDiscussion
    ? CATEGORY_MAP[featuredDiscussion.category]
    : null;

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#EAE9E4] dark:border-[#2B2C27]">
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EAE9E4] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#777873] shadow-subtle dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#9D9E96]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#687B63] dark:text-[#82997B]" />
              <span>100% Anonymous · Real People · Honest Perspectives</span>
            </div>

            <h1 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-[#20211F] dark:text-[#F2F1EC] sm:text-5xl md:text-[56px]">
              Sometimes, strangers give the best advice.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#777873] dark:text-[#9D9E96] sm:text-lg">
              Life gets complicated. Share what&apos;s on your mind anonymously and get
              honest perspectives from people who have been there.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/share"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#687B63] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513] dark:hover:bg-[#93AA8C] sm:w-auto"
              >
                <span>Share Your Problem</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/explore"
                className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#20211F] transition-colors hover:border-[#D5D4CD] hover:bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:hover:border-[#3A3C35] dark:hover:bg-[#22231F] sm:w-auto"
              >
                Explore Stories
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Question Section */}
      {featuredDiscussion && (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <motion.div {...fadeUp}>
            <div className="relative overflow-hidden rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#2B2C27] dark:bg-[#1C1D1A] sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-[#687B63] dark:bg-[#82997B]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#EEF1EA] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#556750] dark:bg-[#242922] dark:text-[#9DB496]">
                    {featuredCategory?.name || featuredDiscussion.category}
                  </span>
                  <span className="text-xs font-medium text-[#777873] dark:text-[#9D9E96]">
                    Featured story
                  </span>
                </div>
                <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
                  Sample discussion
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <h2 className="font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-[#20211F] dark:text-[#F2F1EC] sm:text-3xl">
                    <Link
                      to={`/discussion/${featuredDiscussion.id}`}
                      className="transition-colors hover:text-[#687B63] dark:hover:text-[#82997B]"
                    >
                      {featuredDiscussion.title}
                    </Link>
                  </h2>

                  <p className="mt-3.5 text-base leading-relaxed text-[#777873] dark:text-[#9D9E96]">
                    {featuredDiscussion.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#777873] dark:text-[#9D9E96]">
                    <span className="font-medium text-[#20211F] dark:text-[#F2F1EC]">
                      {featuredDiscussion.authorAlias} ·{' '}
                      {formatRelativeTime(featuredDiscussion.createdAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {countTotalResponses(featuredDiscussion.responses)} responses
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5" />
                      {featuredDiscussion.views} views
                    </span>
                  </div>
                </div>

                <div className="flex lg:col-span-4 lg:justify-end">
                  <Link
                    to={`/discussion/${featuredDiscussion.id}`}
                    className="inline-flex items-center gap-2 rounded-[10px] border border-[#687B63]/40 bg-[#EEF1EA] px-5 py-2.5 text-sm font-medium text-[#3F4E3B] transition-colors hover:bg-[#687B63] hover:text-[#FFFFFF] dark:border-[#82997B]/40 dark:bg-[#242922] dark:text-[#B3C8AD] dark:hover:bg-[#82997B] dark:hover:text-[#141513]"
                  >
                    <span>Read the Discussion</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Trending Discussions */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Open Discussions"
          title="People are figuring things out together."
          description="Honest questions from everyday crossroads. Read thoughtfully, or add your own perspective."
          action={
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#687B63] transition-colors hover:text-[#576852] dark:text-[#82997B] dark:hover:text-[#93AA8C]"
            >
              <span>Browse all stories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <motion.div
          {...fadeUp}
          className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {trendingDiscussions.map((discussion) => (
            <DiscussionCard key={discussion.id} discussion={discussion} />
          ))}
        </motion.div>
      </section>

      {/* Category Section */}
      <section
        id="categories"
        className="border-y border-[#EAE9E4] bg-[#FFFFFF]/55 dark:border-[#2B2C27] dark:bg-[#1C1D1A]/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Browse by Topic"
            title="Every situation has a place."
            description="Find conversations that match what you are carrying right now."
            action={
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#687B63] transition-colors hover:text-[#576852] dark:text-[#82997B] dark:hover:text-[#93AA8C]"
              >
                <span>All categories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <motion.div
            {...fadeUp}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                count={categoryCounts[category.id] || 0}
                useShortLabel
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Simple by Design"
          title="How it works"
          description="No profiles, no algorithms chasing outrage, and no social pressure."
        />

        <motion.div
          {...fadeUp}
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-6 dark:border-[#2B2C27] dark:bg-[#1C1D1A]"
            >
              <span className="font-serif text-2xl font-medium text-[#687B63] dark:text-[#82997B]">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#20211F] dark:text-[#F2F1EC]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#777873] dark:text-[#9D9E96]">
                {step.description}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Community Statistics */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#EAE9E4] bg-[#EEF1EA]/55 px-6 py-8 dark:border-[#2B2C27] dark:bg-[#242922]/50 sm:px-10">
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#EAE9E4] dark:sm:divide-[#2B2C27]">
            <div>
              <p className="font-serif text-3xl font-medium text-[#20211F] dark:text-[#F2F1EC]">
                12,500+
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#777873] dark:text-[#9D9E96]">
                Stories Shared
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-[#20211F] dark:text-[#F2F1EC]">
                48,000+
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#777873] dark:text-[#9D9E96]">
                Helpful Responses
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-[#20211F] dark:text-[#F2F1EC]">
                85+
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#777873] dark:text-[#9D9E96]">
                Countries
              </p>
            </div>
          </div>
          <p className="mt-5 text-center text-[11px] text-[#777873] dark:text-[#9D9E96]">
            Illustrative community figures · Interactive frontend demo using sample stories and
            local browser storage
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
        <motion.div {...fadeUp}>
          <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] text-[#20211F] dark:text-[#F2F1EC] sm:text-4xl">
            You don&apos;t have to figure everything out alone.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#777873] dark:text-[#9D9E96]">
            Someone out there might have the perspective you need.
          </p>
          <div className="mt-8">
            <Link
              to="/share"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#687B63] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513] dark:hover:bg-[#93AA8C]"
            >
              <span>Share What&apos;s on Your Mind</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
