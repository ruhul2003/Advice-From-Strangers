import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Eye,
  ArrowLeft,
  X,
  Plus,
  Check,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useDiscussions } from '../context/DiscussionContext';

const SUGGESTED_TAGS = [
  'crossroads',
  'boundaries',
  'honesty',
  'career-change',
  'relationships',
  'anxiety',
  'family',
];

export default function ShareProblem() {
  const navigate = useNavigate();
  const { addDiscussion, sessionAlias } = useDiscussions();

  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [confirmedAnonymous, setConfirmedAnonymous] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState({});

  const addTag = (rawTag) => {
    const cleaned = rawTag
      .trim()
      .toLowerCase()
      .replace(/^#/, '')
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    if (!cleaned || tags.includes(cleaned) || tags.length >= 4) return;
    setTags((prev) => [...prev, cleaned]);
    setTagInput('');
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!category) {
      nextErrors.category = 'Please choose a category that best fits your situation.';
    }
    if (title.trim().length < 12) {
      nextErrors.title = 'Please enter a title of at least 12 characters.';
    }
    if (description.trim().length < 40) {
      nextErrors.description =
        'Please share at least 40 characters so others can understand the context.';
    }
    if (!confirmedAnonymous) {
      nextErrors.confirmedAnonymous =
        'Please confirm that you understand your story will appear anonymously.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePreviewToggle = () => {
    if (!showPreview) {
      const nextErrors = {};
      if (!category) nextErrors.category = 'Choose a category to preview.';
      if (title.trim().length < 12) nextErrors.title = 'Enter a title of at least 12 characters.';
      if (description.trim().length < 40)
        nextErrors.description = 'Enter a description of at least 40 characters.';
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }
      setErrors({});
    }
    setShowPreview((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const created = addDiscussion({
      category,
      title,
      description,
      tags,
    });
    navigate(`/discussion/${created.id}`);
  };

  const selectedCategoryObj = CATEGORY_MAP[category];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to stories</span>
      </Link>

      <header className="mt-6">
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#30263A] dark:text-[#F7F5FA] sm:text-4xl">
          What&apos;s on your mind?
        </h1>
        <p className="mt-2.5 text-base text-[#5E516E] dark:text-[#C4B9D2]">
          You can share anything. Your identity stays private.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-8">
        {/* Section 1: Category */}
        <section className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B]">
          <div className="flex items-baseline justify-between gap-2">
            <label className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              1. Select a category
            </label>
            <span className="text-xs font-medium text-[#5E516E] dark:text-[#C4B9D2]">Required</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    if (errors.category) setErrors((prev) => ({ ...prev, category: '' }));
                  }}
                  aria-pressed={isSelected}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? 'border-[#30263A] bg-[#EAE5F0] text-[#30263A] dark:border-[#B5A3CC] dark:bg-[#30263A] dark:text-[#B5A3CC]'
                      : 'border-[#E2DCEB] bg-[#F7F5FA]/70 text-[#5E516E] hover:border-[#C5B9D4] hover:text-[#30263A] dark:border-[#382D44] dark:bg-[#18131E]/70 dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  {isSelected && (
                    <Check className="ml-1.5 h-3.5 w-3.5 shrink-0 text-[#30263A] dark:text-[#B5A3CC]" />
                  )}
                </button>
              );
            })}
          </div>
          {errors.category && (
            <p className="mt-2.5 text-xs font-medium text-[#88769F] dark:text-[#B5A3CC]">{errors.category}</p>
          )}
        </section>

        {/* Section 2 & 3: Title + Description */}
        <section className="space-y-6 rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B]">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="problem-title"
                className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]"
              >
                2. Question title
              </label>
              <span className="text-xs tabular-nums text-[#5E516E] dark:text-[#C4B9D2]">
                {title.length} / 140
              </span>
            </div>
            <input
              id="problem-title"
              type="text"
              maxLength={140}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
              }}
              placeholder="What's the situation you're facing?"
              className="mt-2.5 w-full rounded-xl border border-[#E2DCEB] bg-[#F7F5FA] px-4 py-3 text-base text-[#30263A] placeholder-[#5E516E] transition-colors focus:border-[#30263A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#382D44] dark:bg-[#18131E] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2] dark:focus:border-[#B5A3CC] dark:focus:bg-[#221B2B]"
            />
            {errors.title && (
              <p className="mt-2 text-xs font-medium text-[#88769F] dark:text-[#B5A3CC]">{errors.title}</p>
            )}
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="problem-description"
                className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]"
              >
                3. Detailed description
              </label>
              <span className="text-xs tabular-nums text-[#5E516E] dark:text-[#C4B9D2]">
                {description.length} / 3000
              </span>
            </div>
            <textarea
              id="problem-description"
              rows={7}
              maxLength={3000}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description)
                  setErrors((prev) => ({ ...prev, description: '' }));
              }}
              placeholder="Tell us a little more. Share only what you're comfortable sharing..."
              className="mt-2.5 w-full resize-y rounded-xl border border-[#E2DCEB] bg-[#F7F5FA] p-4 text-[15px] leading-relaxed text-[#30263A] placeholder-[#5E516E] transition-colors focus:border-[#30263A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#382D44] dark:bg-[#18131E] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2] dark:focus:border-[#B5A3CC] dark:focus:bg-[#221B2B]"
            />
            {errors.description && (
              <p className="mt-2 text-xs font-medium text-[#88769F] dark:text-[#B5A3CC]">
                {errors.description}
              </p>
            )}
          </div>
        </section>

        {/* Section 4: Optional tags */}
        <section className="rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B]">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="problem-tags"
              className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]"
            >
              4. Optional tags
            </label>
            <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
              Up to 4 tags
            </span>
          </div>

          <div className="mt-3 flex gap-2">
            <input
              id="problem-tags"
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              disabled={tags.length >= 4}
              placeholder={
                tags.length >= 4
                  ? 'Maximum 4 tags added'
                  : 'Add a tag and press Enter (e.g. boundaries)'
              }
              className="flex-1 rounded-xl border border-[#E2DCEB] bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#30263A] placeholder-[#5E516E] focus:border-[#30263A] focus:bg-[#FFFFFF] focus:outline-none disabled:opacity-60 dark:border-[#382D44] dark:bg-[#18131E] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2]"
            />
            <button
              type="button"
              disabled={!tagInput.trim() || tags.length >= 4}
              onClick={() => addTag(tagInput)}
              className="inline-flex items-center gap-1 rounded-[10px] border border-[#E2DCEB] px-3.5 py-2 text-xs font-medium text-[#30263A] transition-colors hover:bg-[#F7F5FA] disabled:opacity-40 dark:border-[#382D44] dark:text-[#F7F5FA]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>

          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE5F0] px-3 py-1 text-xs font-medium text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    aria-label={`Remove tag ${tag}`}
                    className="rounded-full p-0.5 hover:bg-[#30263A]/15"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">Suggested:</span>
            {SUGGESTED_TAGS.filter((t) => !tags.includes(t))
              .slice(0, 5)
              .map((suggested) => (
                <button
                  key={suggested}
                  type="button"
                  disabled={tags.length >= 4}
                  onClick={() => addTag(suggested)}
                  className="rounded-lg border border-[#E2DCEB] px-2 py-0.5 text-[11px] text-[#5E516E] transition-colors hover:border-[#30263A]/50 hover:text-[#30263A] disabled:opacity-40 dark:border-[#382D44] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]"
                >
                  +{suggested}
                </button>
              ))}
          </div>
        </section>

        {/* Section 5: Anonymous confirmation & privacy note */}
        <section className="rounded-2xl border border-[#D5CCE0] bg-[#EAE5F0]/65 p-6 dark:border-[#382D44] dark:bg-[#221B2B]">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#30263A] dark:text-[#B5A3CC]" />
            <div>
              <p className="text-sm font-medium text-[#30263A] dark:text-[#F7F5FA]">
                Your real name, email address, and personal identity will never appear on your
                public story.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
                This post will appear under your anonymous session alias ({sessionAlias}) and
                be saved locally in this browser. Please avoid writing real names or private
                locations inside your story.
              </p>
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-[#E2DCEB] bg-[#FFFFFF] p-3.5 dark:border-[#382D44] dark:bg-[#18131E]">
            <input
              type="checkbox"
              checked={confirmedAnonymous}
              onChange={(e) => {
                setConfirmedAnonymous(e.target.checked);
                if (errors.confirmedAnonymous) {
                  setErrors((prev) => ({ ...prev, confirmedAnonymous: '' }));
                }
              }}
              className="mt-0.5 h-4 w-4 accent-[#30263A] dark:accent-[#B5A3CC]"
            />
            <span className="text-sm text-[#30263A] dark:text-[#F7F5FA]">
              I confirm this story does not include real names or private contact details, and
              I am ready to post anonymously.
            </span>
          </label>
          {errors.confirmedAnonymous && (
            <p className="mt-2 text-xs font-medium text-[#88769F] dark:text-[#B5A3CC]">
              {errors.confirmedAnonymous}
            </p>
          )}
        </section>

        {/* Preview Panel */}
        {showPreview && (
          <section
            aria-label="Story preview"
            className="rounded-2xl border border-[#30263A]/45 bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#B5A3CC]/45 dark:bg-[#221B2B] sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#E2DCEB] pb-3 dark:border-[#382D44]">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#30263A] dark:text-[#B5A3CC]">
                Preview Before Publishing
              </span>
              <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
                {sessionAlias} · Just now
              </span>
            </div>

            <div className="mt-4">
              <span className="inline-flex rounded-full bg-[#EAE5F0] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
                {selectedCategoryObj?.name}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                {title.trim()}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#30263A]/90 dark:text-[#F7F5FA]/90">
                {description
                  .trim()
                  .split(/\n+/)
                  .filter(Boolean)
                  .map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
              </div>
              {tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-[#F7F5FA] px-2.5 py-1 text-xs text-[#5E516E] dark:bg-[#18131E] dark:text-[#C4B9D2]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handlePreviewToggle}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:hover:bg-[#30263A]"
          >
            <Eye className="h-4 w-4" />
            <span>{showPreview ? 'Hide Preview' : 'Preview Before Publishing'}</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#30263A] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
          >
            Publish Anonymously
          </button>
        </div>
      </form>
    </div>
  );
}
