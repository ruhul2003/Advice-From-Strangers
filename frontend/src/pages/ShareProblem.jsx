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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to stories</span>
      </Link>

      <header className="mt-6">
        <h1 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-4xl">
          What&apos;s on your mind?
        </h1>
        <p className="mt-2.5 text-base text-[#5C5E58] dark:text-[#B0B2A9]">
          You can share anything. Your identity stays private.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-8">
        {/* Section 1: Category */}
        <section className="rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#2F312B] dark:bg-[#1C1D1A]">
          <div className="flex items-baseline justify-between gap-2">
            <label className="text-sm font-semibold text-[#1D1E1C] dark:text-[#F4F3EE]">
              1. Select a category
            </label>
            <span className="text-xs font-medium text-[#5C5E58] dark:text-[#B0B2A9]">Required</span>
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
                      ? 'border-[#687B63] bg-[#EEF1EA] text-[#20211F] dark:border-[#82997B] dark:bg-[#242922] dark:text-[#F2F1EC]'
                      : 'border-[#EAE9E4] bg-[#FAF9F6]/60 text-[#777873] hover:border-[#D5D4CD] hover:text-[#20211F] dark:border-[#2B2C27] dark:bg-[#141513]/60 dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  {isSelected && (
                    <Check className="ml-1.5 h-3.5 w-3.5 shrink-0 text-[#687B63] dark:text-[#82997B]" />
                  )}
                </button>
              );
            })}
          </div>
          {errors.category && (
            <p className="mt-2.5 text-xs font-medium text-[#D69B54]">{errors.category}</p>
          )}
        </section>

        {/* Section 2 & 3: Title + Description */}
        <section className="space-y-6 rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-6 dark:border-[#2B2C27] dark:bg-[#1C1D1A]">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="problem-title"
                className="text-sm font-semibold text-[#20211F] dark:text-[#F2F1EC]"
              >
                2. Question title
              </label>
              <span className="text-xs tabular-nums text-[#777873] dark:text-[#9D9E96]">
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
              className="mt-2.5 w-full rounded-xl border border-[#EAE9E4] bg-[#FAF9F6] px-4 py-3 text-base text-[#20211F] placeholder-[#777873] transition-colors focus:border-[#687B63] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B2C27] dark:bg-[#141513] dark:text-[#F2F1EC] dark:placeholder-[#9D9E96] dark:focus:border-[#82997B] dark:focus:bg-[#1C1D1A]"
            />
            {errors.title && (
              <p className="mt-2 text-xs font-medium text-[#D69B54]">{errors.title}</p>
            )}
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="problem-description"
                className="text-sm font-semibold text-[#20211F] dark:text-[#F2F1EC]"
              >
                3. Detailed description
              </label>
              <span className="text-xs tabular-nums text-[#777873] dark:text-[#9D9E96]">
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
              className="mt-2.5 w-full resize-y rounded-xl border border-[#EAE9E4] bg-[#FAF9F6] p-4 text-[15px] leading-relaxed text-[#20211F] placeholder-[#777873] transition-colors focus:border-[#687B63] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B2C27] dark:bg-[#141513] dark:text-[#F2F1EC] dark:placeholder-[#9D9E96] dark:focus:border-[#82997B] dark:focus:bg-[#1C1D1A]"
            />
            {errors.description && (
              <p className="mt-2 text-xs font-medium text-[#D69B54]">
                {errors.description}
              </p>
            )}
          </div>
        </section>

        {/* Section 4: Optional tags */}
        <section className="rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-6 dark:border-[#2B2C27] dark:bg-[#1C1D1A]">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="problem-tags"
              className="text-sm font-semibold text-[#20211F] dark:text-[#F2F1EC]"
            >
              4. Optional tags
            </label>
            <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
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
              className="flex-1 rounded-xl border border-[#EAE9E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#20211F] placeholder-[#777873] focus:border-[#687B63] focus:bg-[#FFFFFF] focus:outline-none disabled:opacity-60 dark:border-[#2B2C27] dark:bg-[#141513] dark:text-[#F2F1EC] dark:placeholder-[#9D9E96]"
            />
            <button
              type="button"
              disabled={!tagInput.trim() || tags.length >= 4}
              onClick={() => addTag(tagInput)}
              className="inline-flex items-center gap-1 rounded-[10px] border border-[#EAE9E4] px-3.5 py-2 text-xs font-medium text-[#20211F] transition-colors hover:bg-[#FAF9F6] disabled:opacity-40 dark:border-[#2B2C27] dark:text-[#F2F1EC]"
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF1EA] px-3 py-1 text-xs font-medium text-[#556750] dark:bg-[#242922] dark:text-[#9DB496]"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    aria-label={`Remove tag ${tag}`}
                    className="rounded-full p-0.5 hover:bg-[#687B63]/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[#777873] dark:text-[#9D9E96]">Suggested:</span>
            {SUGGESTED_TAGS.filter((t) => !tags.includes(t))
              .slice(0, 5)
              .map((suggested) => (
                <button
                  key={suggested}
                  type="button"
                  disabled={tags.length >= 4}
                  onClick={() => addTag(suggested)}
                  className="rounded-lg border border-[#EAE9E4] px-2 py-0.5 text-[11px] text-[#777873] transition-colors hover:border-[#687B63]/50 hover:text-[#20211F] disabled:opacity-40 dark:border-[#2B2C27] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                >
                  +{suggested}
                </button>
              ))}
          </div>
        </section>

        {/* Section 5: Anonymous confirmation & privacy note */}
        <section className="rounded-2xl border border-[#EAE9E4] bg-[#EEF1EA]/45 p-6 dark:border-[#2B2C27] dark:bg-[#242922]/45">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#687B63] dark:text-[#82997B]" />
            <div>
              <p className="text-sm font-medium text-[#20211F] dark:text-[#F2F1EC]">
                Your real name, email address, and personal identity will never appear on your
                public story.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#777873] dark:text-[#9D9E96]">
                This post will appear under your anonymous session alias ({sessionAlias}) and
                be saved locally in this browser. Please avoid writing real names or private
                locations inside your story.
              </p>
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-[#EAE9E4] bg-[#FFFFFF] p-3.5 dark:border-[#2B2C27] dark:bg-[#1C1D1A]">
            <input
              type="checkbox"
              checked={confirmedAnonymous}
              onChange={(e) => {
                setConfirmedAnonymous(e.target.checked);
                if (errors.confirmedAnonymous) {
                  setErrors((prev) => ({ ...prev, confirmedAnonymous: '' }));
                }
              }}
              className="mt-0.5 h-4 w-4 accent-[#687B63]"
            />
            <span className="text-sm text-[#20211F] dark:text-[#F2F1EC]">
              I confirm this story does not include real names or private contact details, and
              I am ready to post anonymously.
            </span>
          </label>
          {errors.confirmedAnonymous && (
            <p className="mt-2 text-xs font-medium text-[#D69B54]">
              {errors.confirmedAnonymous}
            </p>
          )}
        </section>

        {/* Preview Panel */}
        {showPreview && (
          <section
            aria-label="Story preview"
            className="rounded-2xl border border-[#687B63]/45 bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#82997B]/45 dark:bg-[#1C1D1A] sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#EAE9E4] pb-3 dark:border-[#2B2C27]">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#687B63] dark:text-[#82997B]">
                Preview Before Publishing
              </span>
              <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
                {sessionAlias} · Just now
              </span>
            </div>

            <div className="mt-4">
              <span className="inline-flex rounded-full bg-[#EEF1EA] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#556750] dark:bg-[#242922] dark:text-[#9DB496]">
                {selectedCategoryObj?.name}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-medium text-[#20211F] dark:text-[#F2F1EC]">
                {title.trim()}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#20211F]/90 dark:text-[#F2F1EC]/90">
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
                      className="rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-xs text-[#777873] dark:bg-[#141513] dark:text-[#9D9E96]"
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
            className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:hover:bg-[#252622]"
          >
            <Eye className="h-4 w-4" />
            <span>{showPreview ? 'Hide Preview' : 'Preview Before Publishing'}</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#687B63] px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513] dark:hover:bg-[#93AA8C]"
          >
            Publish Anonymously
          </button>
        </div>
      </form>
    </div>
  );
}
