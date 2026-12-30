import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  HeartHandshake,
  MessageSquareHeart,
  EyeOff,
  Scale,
  ArrowRight,
  Check,
  Minus,
} from 'lucide-react';
import heroStoryImg from '../assets/hero-story-circle.jpg';

export default function HowItWorks() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      {/* Header */}
      <header className="border-b border-[#E2DCEB] pb-10 dark:border-[#382D44]">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88769F] dark:text-[#B5A3CC]">
          About the Platform
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.02em] text-[#30263A] dark:text-[#F7F5FA] sm:text-5xl">
          Honest conversations, without the weight of identity.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2] sm:text-lg">
          Advice From Strangers is built for moments when talking to friends or family feels
          too close to home—or when you simply need a calm, grounded perspective from
          someone outside your circle.
        </p>

        <figure className="mt-8 overflow-hidden rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B]">
          <img
            src={heroStoryImg}
            alt="Warm storybook illustration of a person reading kind anonymous advice from strangers in cozy rooms"
            className="h-64 w-full object-cover sm:h-[340px]"
          />
          <figcaption className="border-t border-[#E2DCEB] px-4 py-2.5 text-xs text-[#5E516E] dark:border-[#382D44] dark:text-[#C4B9D2]">
            Quiet voices across the world—reaching out anonymously so nobody feels alone.
          </figcaption>
        </figure>
      </header>

      {/* Editorial sections */}
      <div className="mt-12 space-y-14">
        <section className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              What is Advice From Strangers?
            </h2>
          </div>
          <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#30263A]/85 dark:text-[#F7F5FA]/85 md:col-span-8">
            <p>
              It is a quiet, anonymous space where people share real-life dilemmas—from
              unspoken feelings and family expectations to career crossroads and quiet
              loneliness—and receive thoughtful perspectives from others who have lived
              through similar moments.
            </p>
            <p>
              Unlike traditional social platforms, there are no follower counts, no personal
              feeds to curate, and no incentive to perform for attention. Every conversation
              stands on its own honesty.
            </p>
          </div>
        </section>

        <section className="grid gap-6 border-t border-[#E2DCEB] pt-12 dark:border-[#382D44] md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              Why anonymous advice?
            </h2>
          </div>
          <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#30263A]/85 dark:text-[#F7F5FA]/85 md:col-span-8">
            <p>
              People who love us often carry their own expectations for how our lives should
              look. That closeness can make it hard to admit uncertainty, financial stress, or
              doubts about a relationship or career.
            </p>
            <p>
              Anonymity removes social reputation from the room. You can ask the exact
              question you&apos;ve been afraid to say out loud, and strangers can answer with
              candor, empathy, and lived experience rather than politeness.
            </p>
          </div>
        </section>

        {/* How to share & How to respond */}
        <section className="grid gap-6 border-t border-[#E2DCEB] pt-12 dark:border-[#382D44] md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
              <EyeOff className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              How to share a problem
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
              <li>1. Pick the topic that best fits your situation.</li>
              <li>2. Write a clear question title that captures the core dilemma.</li>
              <li>
                3. Share enough context for strangers to understand, while leaving out real
                names, workplaces, or identifying details.
              </li>
              <li>4. Preview your story and publish anonymously.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
              <MessageSquareHeart className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              How to respond to someone
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
              <li>1. Read the full story before reacting—context matters.</li>
              <li>
                2. Share what helped you or what questions might bring clarity, rather than
                issuing rigid commands.
              </li>
              <li>3. Be honest without being cruel; directness and warmth can coexist.</li>
              <li>4. Vote helpful responses up so thoughtful advice rises to the top.</li>
            </ul>
          </div>
        </section>

        {/* Community guidelines */}
        <section className="border-t border-[#E2DCEB] pt-12 dark:border-[#382D44]">
          <div className="flex items-center gap-2.5 text-[#88769F] dark:text-[#B5A3CC]">
            <Scale className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.12em]">
              Community Guidelines
            </span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
            Keeping this space thoughtful and human
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#D5CCE0] bg-[#EAE5F0]/55 p-6 dark:border-[#382D44] dark:bg-[#30263A]/65">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                <HeartHandshake className="h-4 w-4 text-[#30263A] dark:text-[#B5A3CC]" />
                What we encourage
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#30263A]/85 dark:text-[#F7F5FA]/85">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#30263A] dark:text-[#B5A3CC]" />
                  <span>Honest perspectives grounded in real experience.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#30263A] dark:text-[#B5A3CC]" />
                  <span>Listening without judgment, sarcasm, or mockery.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#30263A] dark:text-[#B5A3CC]" />
                  <span>Respecting different cultures, timelines, and choices.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 dark:border-[#382D44] dark:bg-[#221B2B]">
              <h3 className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                What has no place here
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5E516E] dark:text-[#C4B9D2]">
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#88769F] dark:text-[#B5A3CC]" />
                  <span>Harassment, shaming, or hostile replies.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#88769F] dark:text-[#B5A3CC]" />
                  <span>Sharing personal names, contact details, or doxxing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#88769F] dark:text-[#B5A3CC]" />
                  <span>Spam, self-promotion, or medical/legal impersonation.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Privacy and safety */}
        <section className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                Privacy &amp; Safety
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
                No real name, email, or account profile is ever required or displayed. Every
                story and response includes a reporting option to flag harmful content. Note
                that in this frontend preview, preloaded discussions are sample stories, and
                any stories, replies, bookmarks, or votes you create are stored locally in your
                own browser.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E2DCEB] pt-10 dark:border-[#382D44] sm:flex-row">
        <p className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
          Ready to read or share a story?
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/explore"
            className="rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA]"
          >
            Explore Stories
          </Link>
          <Link
            to="/share"
            className="inline-flex items-center gap-2 rounded-[10px] bg-[#30263A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
          >
            <span>Share Your Problem</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
