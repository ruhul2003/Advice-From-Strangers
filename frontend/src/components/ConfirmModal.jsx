import { useEffect, useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'warning',
  reasons = null,
}) {
  const [selectedReason, setSelectedReason] = useState(
    reasons && reasons.length > 0 ? reasons[0] : ''
  );

  useEffect(() => {
    if (!isOpen) return;
    if (reasons && reasons.length > 0) {
      setSelectedReason(reasons[0]);
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, reasons]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#20211F]/40 p-4 backdrop-blur-[2px] dark:bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#DDDCD4] bg-[#FFFFFF] p-6 shadow-elevated dark:border-[#2F312B] dark:bg-[#1C1D1A]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF6EC] text-[#C98A3F] dark:bg-[#2D2418] dark:text-[#E0A862]">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <h3
              id="modal-title"
              className="font-serif text-lg font-medium text-[#1D1E1C] dark:text-[#F4F3EE]"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1 text-[#5C5E58] transition-colors hover:bg-[#FAF9F6] hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:bg-[#252622] dark:hover:text-[#F4F3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {description && (
          <p className="mt-3 text-sm leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
            {description}
          </p>
        )}

        {reasons && reasons.length > 0 && (
          <fieldset className="mt-4 space-y-2">
            <legend className="text-xs font-medium uppercase tracking-wider text-[#777873] dark:text-[#9D9E96]">
              Select a reason
            </legend>
            {reasons.map((reason) => (
              <label
                key={reason}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                  selectedReason === reason
                    ? 'border-[#687B63] bg-[#EEF1EA]/60 text-[#20211F] dark:border-[#82997B] dark:bg-[#242922] dark:text-[#F2F1EC]'
                    : 'border-[#EAE9E4] text-[#777873] hover:border-[#D5D4CD] dark:border-[#2B2C27] dark:text-[#9D9E96]'
                }`}
              >
                <input
                  type="radio"
                  name="report-reason"
                  value={reason}
                  checked={selectedReason === reason}
                  onChange={() => setSelectedReason(reason)}
                  className="accent-[#687B63]"
                />
                <span>{reason}</span>
              </label>
            ))}
          </fieldset>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:hover:bg-[#252622]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => onConfirm(selectedReason)}
            className={`rounded-[10px] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors ${
              tone === 'danger'
                ? 'bg-[#B85C4F] hover:bg-[#A14D41]'
                : 'bg-[#687B63] hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513] dark:hover:bg-[#93AA8C]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
