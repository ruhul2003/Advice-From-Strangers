import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Eye,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import { useDiscussions } from '../context/DiscussionContext';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import DiscussionCard from '../components/DiscussionCard';
import CategoryCard from '../components/CategoryCard';
import SectionHeading from '../components/SectionHeading';
import { countTotalResponses, formatRelativeTime } from '../utils/formatters';
import strangersHelpingImg from '../assets/strangers-helping.jpg';
import shareFreelySvg from '../assets/share-freely.svg';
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
    image: shareFreelySvg,
    imageAlt: 'Minimal illustration of anonymous hands writing in an open notebook',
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
    imageAlt: 'Minimal illustration of an anonymous person looking toward morning light',
    badge: 'Steady Ground',
  },
];

export default function Home() {
  const { discussions } = useDiscussions();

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
      {/* Aesthetic Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#DDDCD4] bg-[#FAF9F6] dark:border-[#2F312B] dark:bg-[#141513]">
        {/* Soft atmospheric background wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute left-1/2 top-12 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(104,123,99,0.12)_0%,rgba(214,155,84,0.08)_45%,transparent_75%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_center,rgba(143,168,136,0.14)_0%,rgba(224,168,98,0.07)_45%,transparent_75%)]" />
          <div
            className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
            style={{
              backgroundImage:
                'radial-gradient(#C8C6BC 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pt-20">
          {/* Centered Editorial Lockup */}
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DDDCD4] bg-[#FFFFFF]/90 px-3.5 py-1.5 text-xs font-medium text-[#4E6249] shadow-subtle backdrop-blur-sm dark:border-[#2F312B] dark:bg-[#1C1D1A]/90 dark:text-[#A5BF9E]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>100% Anonymous · Real People · Honest Perspectives</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif text-[36px] font-medium leading-[1.1] tracking-[-0.025em] text-[#1D1E1C] dark:text-[#F4F3EE] min-[400px]:text-[42px] sm:text-5xl md:text-[62px]"
            >
              Sometimes, strangers
              <span className="mt-1 block">
                give the{' '}
                <span className="italic font-normal text-[#4E6249] dark:text-[#98B291]">
                  best advice.
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#5C5E58] dark:text-[#B4B6AD] sm:text-lg"
            >
              Life gets complicated. Share what&apos;s on your mind anonymously and get
              honest perspectives from people who have been there.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/share"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#4E6249] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#3F503B] dark:bg-[#8FA888] dark:text-[#141513] dark:hover:bg-[#A3BA9C] sm:w-auto"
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
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[10px] border border-[#CCCAC0] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#1D1E1C] shadow-subtle transition-colors hover:border-[#4E6249] hover:bg-[#EEF1EA]/60 dark:border-[#3A3C35] dark:bg-[#1C1D1A] dark:text-[#F4F3EE] dark:hover:border-[#8FA888] dark:hover:bg-[#272D25] sm:w-auto"
                >
                  Explore Stories
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Aesthetic Layered Editorial Exchange Showcase */}
          <div className="relative mx-auto mt-12 max-w-5xl lg:mt-14">
            {/* Center photograph: anonymous strangers passing a quiet note */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto overflow-hidden rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF] p-2 shadow-elevated dark:border-[#2F312B] dark:bg-[#1C1D1A] lg:max-w-[540px]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <img
                  src={strangersHelpingImg}
                  alt="Two anonymous strangers gently passing a folded note across a wooden table"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1D1E1C]/45 via-transparent to-transparent"
                />
                <p className="absolute bottom-3.5 left-4 right-4 text-xs font-medium tracking-wide text-[#FAF9F6]/95">
                  No names. No followers. Just one stranger helping another feel less alone.
                </p>
              </div>
            </motion.div>

            {/* Paired Note Cards (overlay flanks on lg+, clean grid below photo on mobile/tablet) */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-0">
              {/* Left floating anonymous dilemma card */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="lg:pointer-events-auto lg:absolute lg:left-0 lg:top-8 lg:w-[272px]"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF]/95 p-4 shadow-elevated backdrop-blur-md dark:border-[#2F312B] dark:bg-[#1C1D1A]/95"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E7ECE2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#465941] dark:bg-[#272D25] dark:text-[#A5BF9E]">
                      Relationships
                    </span>
                    <span className="text-[11px] font-medium text-[#5C5E58] dark:text-[#B0B2A9]">
                      Anonymous
                    </span>
                  </div>
                  <p className="mt-2.5 font-serif text-[15px] leading-snug text-[#1D1E1C] dark:text-[#F4F3EE]">
                    &ldquo;I&apos;m scared telling my best friend how I feel might ruin four
                    years of trust.&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#5C5E58] dark:text-[#B0B2A9]">
                    <span>Stranger #214</span>
                    <Link
                      to="/discussion/disc-best-friend-feelings"
                      className="font-semibold text-[#4E6249] hover:underline dark:text-[#98B291]"
                    >
                      Read story →
                    </Link>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right floating perspective card */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:pointer-events-auto lg:absolute lg:bottom-8 lg:right-0 lg:w-[272px]"
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-2xl border border-[#C8D2C3] bg-[#F2F5EE]/95 p-4 shadow-elevated backdrop-blur-md dark:border-[#364033] dark:bg-[#222820]/95"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4E6249] dark:text-[#A5BF9E]">
                    <HeartHandshake className="h-3.5 w-3.5" />
                    <span>Shared Perspective</span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#1D1E1C] dark:text-[#F4F3EE]">
                    &ldquo;Tell her calmly without pressure. Real friendship handles honesty
                    far better than unspoken distance.&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#5C5E58] dark:text-[#B0B2A9]">
                    <span>Stranger #284</span>
                    <span className="font-medium text-[#4E6249] dark:text-[#98B291]">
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
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <motion.div {...fadeUp}>
            <div className="relative overflow-hidden rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#2F312B] dark:bg-[#1C1D1A] sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5 bg-[#4E6249] dark:bg-[#8FA888]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#E7ECE2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#465941] dark:bg-[#272D25] dark:text-[#A5BF9E]">
                    {featuredCategory?.name || featuredDiscussion.category}
                  </span>
                  <span className="text-xs font-semibold text-[#5C5E58] dark:text-[#B0B2A9]">
                    Featured story
                  </span>
                </div>
                <span className="text-xs font-medium text-[#5C5E58] dark:text-[#B0B2A9]">
                  Sample discussion
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <h2 className="font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-3xl">
                    <Link
                      to={`/discussion/${featuredDiscussion.id}`}
                      className="transition-colors hover:text-[#4E6249] dark:hover:text-[#98B291]"
                    >
                      {featuredDiscussion.title}
                    </Link>
                  </h2>

                  <p className="mt-3.5 text-base leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
                    {featuredDiscussion.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C5E58] dark:text-[#B0B2A9]">
                    <span className="font-semibold text-[#1D1E1C] dark:text-[#F4F3EE]">
                      {featuredDiscussion.authorAlias} ·{' '}
                      {formatRelativeTime(featuredDiscussion.createdAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-[#4E6249] dark:text-[#98B291]" />
                      {countTotalResponses(featuredDiscussion.responses)} responses
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-[#4E6249] dark:text-[#98B291]" />
                      {featuredDiscussion.views} views
                    </span>
                  </div>
                </div>

                <div className="flex lg:col-span-4 lg:justify-end">
                  <Link
                    to={`/discussion/${featuredDiscussion.id}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#4E6249]/35 bg-[#E7ECE2] px-5 py-2.5 text-sm font-semibold text-[#33442F] transition-colors hover:bg-[#4E6249] hover:text-[#FFFFFF] dark:border-[#8FA888]/40 dark:bg-[#272D25] dark:text-[#B8D0B1] dark:hover:bg-[#8FA888] dark:hover:text-[#141513] sm:w-auto"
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
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Open Discussions"
          title="People are figuring things out together."
          description="Honest questions from everyday crossroads. Read thoughtfully, or add your own perspective."
          action={
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4E6249] transition-colors hover:text-[#3E5039] dark:text-[#98B291] dark:hover:text-[#B0C9A9]"
            >
              <span>Browse all stories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {trendingDiscussions.map((discussion) => (
            <motion.div key={discussion.id} variants={staggerItem} className="flex">
              <DiscussionCard discussion={discussion} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Category Section */}
      <section
        id="categories"
        className="border-y border-[#DDDCD4] bg-[#F3F1EC]/70 dark:border-[#2F312B] dark:bg-[#191A17]"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Browse by Topic"
            title="Every situation has a place."
            description="Find conversations that match what you are carrying right now."
            action={
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4E6249] transition-colors hover:text-[#3E5039] dark:text-[#98B291] dark:hover:text-[#B0C9A9]"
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
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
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
              className="group overflow-hidden rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF] shadow-subtle transition-all hover:border-[#5B6F56] hover:shadow-elevated dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:hover:border-[#8FA888]"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#DDDCD4] bg-[#F5F3EE] dark:border-[#2F312B] dark:bg-[#181916]">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#DDDCD4] bg-[#FFFFFF]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D1E1C] shadow-subtle backdrop-blur-sm dark:border-[#2F312B] dark:bg-[#1C1D1A]/95 dark:text-[#F4F3EE]">
                  {step.badge}
                </span>
              </div>

              <div className="p-6">
                <span className="font-serif text-xl font-medium text-[#4E6249] dark:text-[#98B291]">
                  {step.number}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#1D1E1C] dark:text-[#F4F3EE]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Community Statistics */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="rounded-2xl border border-[#D4DDD0] bg-[#E7ECE2]/85 px-6 py-8 dark:border-[#2F382D] dark:bg-[#222820] sm:px-10"
        >
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#C8D2C3] dark:sm:divide-[#364033]">
            <div>
              <p className="font-serif text-3xl font-medium text-[#1D1E1C] dark:text-[#F4F3EE]">
                12,500+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#4E6249] dark:text-[#A5BF9E]">
                Stories Shared
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-[#1D1E1C] dark:text-[#F4F3EE]">
                48,000+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#4E6249] dark:text-[#A5BF9E]">
                Helpful Responses
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-[#1D1E1C] dark:text-[#F4F3EE]">
                85+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#4E6249] dark:text-[#A5BF9E]">
                Countries
              </p>
            </div>
          </div>
          <p className="mt-5 text-center text-[11px] font-medium text-[#5C5E58] dark:text-[#B0B2A9]">
            Illustrative community figures · Interactive frontend demo using sample stories and
            local browser storage
          </p>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-24 lg:px-8">
        <motion.div {...fadeUp}>
          <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-4xl">
            You don&apos;t have to figure everything out alone.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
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
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#4E6249] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#3F503B] dark:bg-[#8FA888] dark:text-[#141513] dark:hover:bg-[#A3BA9C] sm:w-auto"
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
