import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Eye,
  ShieldCheck,
  HeartHandshake,
  PenLine,
} from 'lucide-react';
import { useDiscussions } from '../context/DiscussionContext';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import DiscussionCard from '../components/DiscussionCard';
import CategoryCard from '../components/CategoryCard';
import SectionHeading from '../components/SectionHeading';
import AnonymousAvatar from '../components/AnonymousAvatar';
import { countTotalResponses, formatRelativeTime } from '../utils/formatters';
import heroStoryImg from '../assets/hero-story-circle.jpg';
import shareFreelyImg from '../assets/share-freely-story.jpg';
import strangersHelpingImg from '../assets/strangers-helping.jpg';
import findClaritySvg from '../assets/find-clarity.svg';

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08,
    },
  },
  viewport: { once: true, amount: 0.1 },
};

const staggerItem = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
};

const STEPS = [
  {
    number: '01',
    title: 'Share Freely',
    description: 'Tell your story without revealing who you are.',
    image: shareFreelyImg,
    imageAlt: 'Warm evening illustration of an anonymous person writing openly in a notebook by lamp light',
    badge: 'Anonymous Voice',
  },
  {
    number: '02',
    title: 'Strangers Helping Strangers',
    description: 'Get honest opinions and quiet empathy from people around the world.',
    image: strangersHelpingImg,
    imageAlt:
      'Two anonymous strangers passing a folded note across a wooden table, faces unseen',
    badge: 'Human Connection',
  },
  {
    number: '03',
    title: 'Find Your Clarity',
    description: "Explore different viewpoints and decide what's right for you.",
    image: findClaritySvg,
    imageAlt: 'Cozy illustration of an anonymous person looking out a bedroom window at calm lavender dawn',
    badge: 'Steady Ground',
  },
];

export default function Home() {
  const { discussions, sessionAlias } = useDiscussions();

  const featuredDiscussion = useMemo(
    () => discussions.find((d) => d.featured) || discussions[0],
    [discussions]
  );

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
    <div className="overflow-x-hidden">
      {/* Full-Screen Formal Editorial Hero */}
      <section className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-center overflow-hidden border-b border-[#E2DCEB] bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#18131E]">
        {/* Clean solid geometric backdrop (zero gradients) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-[#88769F]/25 dark:text-[#88769F]/20"
        >
          <defs>
            <pattern id="hero-dots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.15" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>

        <div className="relative z-10 w-full px-4 py-10 sm:px-8 sm:py-12 lg:px-14 xl:px-20">
          {/* Centered Formal Editorial Headline & CTAs */}
          <div className="mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2DCEB] bg-[#FFFFFF]/95 px-4 py-1.5 text-xs font-medium tracking-wide text-[#30263A] shadow-subtle backdrop-blur-sm dark:border-[#382D44] dark:bg-[#221B2B]/95 dark:text-[#B5A3CC]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>100% Anonymous · Real People · Honest Perspectives</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#30263A] dark:text-[#F7F5FA] min-[400px]:text-[46px] sm:text-6xl lg:text-[76px]"
            >
              Sometimes, strangers
              <span className="mt-1.5 block">
                give the{' '}
                <span className="italic font-medium text-[#88769F] dark:text-[#B5A3CC]">
                  best advice.
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2] sm:text-xl"
            >
              Life gets complicated. Share what&apos;s on your mind anonymously and get
              honest perspectives from people who have been there.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/share"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#30263A] px-7 py-3 text-sm font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA] sm:w-auto"
                >
                  <span>Share Your Problem</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/explore"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[10px] border border-[#D5CCE0] bg-[#FFFFFF] px-7 py-3 text-sm font-semibold text-[#30263A] shadow-subtle transition-colors hover:border-[#30263A] hover:bg-[#EAE5F0]/70 dark:border-[#443753] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:hover:border-[#B5A3CC] dark:hover:bg-[#30263A] sm:w-auto"
                >
                  Explore Stories
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Full-Width Layered Editorial Exchange Showcase */}
          <div className="relative mx-auto mt-10 w-full max-w-[1440px] lg:mt-12">
            {/* Center photograph */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto overflow-hidden rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-2 shadow-elevated dark:border-[#382D44] dark:bg-[#221B2B] lg:max-w-[660px] xl:max-w-[740px]"
            >
              <div className="overflow-hidden rounded-xl border border-[#E2DCEB] dark:border-[#382D44]">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={heroStoryImg}
                    alt="Warm illustration of a person at their desk receiving quiet, supportive anonymous messages from kind strangers around the world"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="border-t border-[#E2DCEB] bg-[#EAE5F0] px-4 py-2.5 text-center text-xs font-medium tracking-wide text-[#30263A] dark:border-[#382D44] dark:bg-[#30263A] dark:text-[#F7F5FA]">
                  Quiet rooms across the world, connected by honest words and empathy.
                </p>
              </div>
            </motion.div>

            {/* Flanking Note Cards */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, x: -20, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="lg:pointer-events-auto lg:absolute lg:left-0 lg:top-8 lg:w-[300px] xl:w-[330px]"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF]/95 p-5 shadow-elevated backdrop-blur-md dark:border-[#382D44] dark:bg-[#221B2B]/95"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EAE5F0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
                      Relationships
                    </span>
                    <span className="text-[11px] font-medium text-[#5E516E] dark:text-[#C4B9D2]">
                      Anonymous
                    </span>
                  </div>
                  <p className="mt-2.5 font-serif text-[15.5px] leading-snug text-[#30263A] dark:text-[#F7F5FA]">
                    &ldquo;I&apos;m scared telling my best friend how I feel might ruin four
                    years of trust.&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#5E516E] dark:text-[#C4B9D2]">
                    <span>Stranger #214</span>
                    <Link
                      to="/discussion/disc-best-friend-feelings"
                      className="font-semibold text-[#30263A] hover:underline dark:text-[#B5A3CC]"
                    >
                      Read story →
                    </Link>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:pointer-events-auto lg:absolute lg:bottom-8 lg:right-0 lg:w-[300px] xl:w-[330px]"
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-2xl border border-[#D5CCE0] bg-[#EAE5F0]/95 p-5 shadow-elevated backdrop-blur-md dark:border-[#443753] dark:bg-[#2B2235]/95"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#30263A] dark:text-[#B5A3CC]">
                    <HeartHandshake className="h-3.5 w-3.5" />
                    <span>Shared Perspective</span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#30263A] dark:text-[#F7F5FA]">
                    &ldquo;Tell her calmly without pressure. Real friendship handles honesty
                    far better than unspoken distance.&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#5E516E] dark:text-[#C4B9D2]">
                    <span>Stranger #284</span>
                    <span className="font-medium text-[#30263A] dark:text-[#B5A3CC]">
                      31 found helpful
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Question Section */}
      {featuredDiscussion && (
        <section className="w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-14 xl:px-20">
          <motion.div {...fadeUp}>
            <div className="relative overflow-hidden rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5 bg-[#30263A] dark:bg-[#B5A3CC]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#EAE5F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
                    {featuredCategory?.name || featuredDiscussion.category}
                  </span>
                  <span className="text-xs font-semibold text-[#5E516E] dark:text-[#C4B9D2]">
                    Featured story
                  </span>
                </div>
                <span className="text-xs font-medium text-[#5E516E] dark:text-[#C4B9D2]">
                  Sample discussion
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <h2 className="font-serif text-2xl font-semibold leading-snug tracking-[-0.015em] text-[#30263A] dark:text-[#F7F5FA] sm:text-3xl">
                    <Link
                      to={`/discussion/${featuredDiscussion.id}`}
                      className="transition-colors hover:text-[#30263A] dark:hover:text-[#B5A3CC]"
                    >
                      {featuredDiscussion.title}
                    </Link>
                  </h2>

                  <p className="mt-3.5 text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
                    {featuredDiscussion.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5E516E] dark:text-[#C4B9D2]">
                    <span className="font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                      {featuredDiscussion.authorAlias} ·{' '}
                      {formatRelativeTime(featuredDiscussion.createdAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-[#30263A] dark:text-[#B5A3CC]" />
                      {countTotalResponses(featuredDiscussion.responses)} responses
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-[#30263A] dark:text-[#B5A3CC]" />
                      {featuredDiscussion.views} views
                    </span>
                  </div>
                </div>

                <div className="flex lg:col-span-4 lg:justify-end">
                  <Link
                    to={`/discussion/${featuredDiscussion.id}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#30263A]/30 bg-[#EAE5F0] px-5 py-2.5 text-sm font-semibold text-[#30263A] transition-colors hover:bg-[#30263A] hover:text-[#FFFFFF] dark:border-[#B5A3CC]/40 dark:bg-[#30263A] dark:text-[#B5A3CC] dark:hover:bg-[#B5A3CC] dark:hover:text-[#18131E] sm:w-auto"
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

      {/* Trending Discussions (Facebook-style Feed + Right Rail) */}
      <section className="w-full px-4 py-10 sm:px-8 sm:py-16 lg:px-14 xl:px-20">
        <SectionHeading
          eyebrow="Open Discussions"
          title="People are figuring things out together."
          description="Honest questions from everyday crossroads. Read thoughtfully, or add your own perspective."
          action={
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#30263A] transition-colors hover:text-[#463854] dark:text-[#B5A3CC] dark:hover:text-[#C6B6DA]"
            >
              <span>Browse all stories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Main Facebook-style vertical feed */}
          <div className="space-y-5 lg:col-span-8">
            {/* Quick-share composer prompt */}
            <div className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-4 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-5">
              <div className="flex items-center gap-3">
                <AnonymousAvatar alias={sessionAlias} size="lg" />
                <Link
                  to="/share"
                  className="flex-1 rounded-full border border-[#E2DCEB] bg-[#F7F5FA] px-4 py-2.5 text-sm text-[#5E516E] transition-colors hover:border-[#88769F] hover:bg-[#EAE5F0]/60 hover:text-[#30263A] dark:border-[#382D44] dark:bg-[#18131E] dark:text-[#C4B9D2] dark:hover:border-[#B5A3CC] dark:hover:text-[#F7F5FA]"
                >
                  What&apos;s on your mind, {sessionAlias}? Share anonymously...
                </Link>
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DCEB] pt-3 dark:border-[#382D44]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {CATEGORIES.slice(0, 4).map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/explore?category=${cat.id}`}
                      className="rounded-lg px-2.5 py-1 text-xs font-medium text-[#5E516E] transition-colors hover:bg-[#EAE5F0] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/share"
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#30263A] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
                >
                  <PenLine className="h-3.5 w-3.5" />
                  <span>Write Story</span>
                </Link>
              </div>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, amount: 0.05 }}
              className="space-y-5"
            >
              {trendingDiscussions.map((discussion) => (
                <motion.div key={discussion.id} variants={staggerItem}>
                  <DiscussionCard discussion={discussion} />
                </motion.div>
              ))}
            </motion.div>

            <div className="pt-2 text-center">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#D5CCE0] bg-[#FFFFFF] px-6 py-2.5 text-sm font-semibold text-[#30263A] shadow-subtle transition-colors hover:border-[#30263A] hover:bg-[#EAE5F0]/70 dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:hover:border-[#B5A3CC] dark:hover:bg-[#30263A]"
              >
                <span>See all discussions in Explore</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Feed Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-5 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#88769F] dark:text-[#B5A3CC]">
                  Topics &amp; Spaces
                </h3>
                <ul className="mt-3.5 space-y-1">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        to={`/explore?category=${cat.id}`}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#30263A] transition-colors hover:bg-[#EAE5F0]/70 dark:text-[#F7F5FA] dark:hover:bg-[#30263A]"
                      >
                        <span className="font-medium">{cat.name}</span>
                        <span className="rounded-full bg-[#F7F5FA] px-2 py-0.5 text-xs text-[#5E516E] dark:bg-[#18131E] dark:text-[#C4B9D2]">
                          {categoryCounts[cat.id] || 0}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#D5CCE0] bg-[#EAE5F0]/70 p-5 dark:border-[#382D44] dark:bg-[#221B2B]">
                <div className="flex items-center gap-2 text-[#30263A] dark:text-[#B5A3CC]">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.1em]">
                    Anonymous Community
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
                  Every post here is shared without real names, follower counts, or public
                  profiles. Offer honest, supportive perspectives from real experience.
                </p>
                <Link
                  to="/how-it-works"
                  className="mt-3 inline-block text-xs font-semibold text-[#30263A] hover:underline dark:text-[#B5A3CC]"
                >
                  How it works →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Category Section */}
      <section
        id="categories"
        className="border-y border-[#E2DCEB] bg-[#EAE5F0]/65 dark:border-[#382D44] dark:bg-[#1E1726]"
      >
        <div className="w-full px-4 py-14 sm:px-8 sm:py-20 lg:px-14 xl:px-20">
          <SectionHeading
            eyebrow="Browse by Topic"
            title="Every situation has a place."
            description="Find conversations that match what you are carrying right now."
            action={
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#30263A] transition-colors hover:text-[#463854] dark:text-[#B5A3CC] dark:hover:text-[#C6B6DA]"
              >
                <span>All categories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CATEGORIES.map((category) => (
              <motion.div key={category.id} variants={staggerItem}>
                <CategoryCard
                  category={category}
                  count={categoryCounts[category.id] || 0}
                  useShortLabel
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Humans Helping Humans Anonymously / How It Works */}
      <section className="w-full px-4 py-14 sm:px-8 sm:py-20 lg:px-14 xl:px-20">
        <SectionHeading
          eyebrow="Humans Helping Humans"
          title="Kindness without identity"
          description="No profiles, no algorithms chasing outrage—just real people quietly showing up for one another."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {STEPS.map((step) => (
            <motion.div
              key={step.number}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group overflow-hidden rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] shadow-subtle transition-all hover:border-[#30263A] hover:shadow-elevated dark:border-[#382D44] dark:bg-[#221B2B] dark:hover:border-[#B5A3CC]"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E2DCEB] bg-[#F2EEF7] dark:border-[#382D44] dark:bg-[#1D1724]">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#E2DCEB] bg-[#FFFFFF]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#30263A] shadow-subtle backdrop-blur-sm dark:border-[#382D44] dark:bg-[#221B2B]/95 dark:text-[#F7F5FA]">
                  {step.badge}
                </span>
              </div>

              <div className="p-6">
                <span className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#B5A3CC]">
                  {step.number}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Community Statistics */}
      <section className="w-full px-4 pb-10 sm:px-8 lg:px-14 xl:px-20">
        <motion.div
          {...fadeUp}
          className="rounded-2xl border border-[#D5CCE0] bg-[#EAE5F0]/85 px-6 py-8 dark:border-[#382D44] dark:bg-[#221B2B] sm:px-10"
        >
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#D5CCE0] dark:sm:divide-[#382D44]">
            <div>
              <p className="font-serif text-3xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                12,500+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#30263A] dark:text-[#B5A3CC]">
                Stories Shared
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                48,000+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#30263A] dark:text-[#B5A3CC]">
                Helpful Responses
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                85+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#30263A] dark:text-[#B5A3CC]">
                Countries
              </p>
            </div>
          </div>
          <p className="mt-5 text-center text-[11px] font-medium text-[#5E516E] dark:text-[#C4B9D2]">
            Illustrative community figures · Interactive frontend demo using sample stories and
            local browser storage
          </p>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-8 sm:py-24 lg:px-14">
        <motion.div {...fadeUp}>
          <h2 className="font-serif text-3xl font-semibold tracking-[-0.015em] text-[#30263A] dark:text-[#F7F5FA] sm:text-4xl">
            You don&apos;t have to figure everything out alone.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
            Someone out there might have the perspective you need.
          </p>
          <div className="mt-8">
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block w-full sm:w-auto"
            >
              <Link
                to="/share"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#30263A] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA] sm:w-auto"
              >
                <span>Share What&apos;s on Your Mind</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
