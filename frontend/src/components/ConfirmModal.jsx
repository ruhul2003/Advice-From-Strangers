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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18131E]/45 p-4 backdrop-blur-[2px] dark:bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-elevated dark:border-[#382D44] dark:bg-[#221B2B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F3EEF9] text-[#88769F] dark:bg-[#2F243B] dark:text-[#B5A3CC]">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <h3
              id="modal-title"
              className="font-serif text-lg font-semibold text-[#30263A] dark:text-[#F7F5FA]"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1 text-[#5E516E] transition-colors hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {description && (
          <p className="mt-3 text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
            {description}
          </p>
        )}

        {reasons && reasons.length > 0 && (
          <fieldset className="mt-4 space-y-2">
            <legend className="text-xs font-medium uppercase tracking-wider text-[#5E516E] dark:text-[#C4B9D2]">
              Select a reason
            </legend>
            {reasons.map((reason) => (
              <label
                key={reason}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                  selectedReason === reason
                    ? 'border-[#30263A] bg-[#EAE5F0]/70 text-[#30263A] dark:border-[#B5A3CC] dark:bg-[#30263A] dark:text-[#F7F5FA]'
                    : 'border-[#E2DCEB] text-[#5E516E] hover:border-[#C5B9D4] dark:border-[#382D44] dark:text-[#C4B9D2]'
                }`}
              >
                <input
                  type="radio"
                  name="report-reason"
                  value={reason}
                  checked={selectedReason === reason}
                  onChange={() => setSelectedReason(reason)}
                  className="accent-[#30263A] dark:accent-[#B5A3CC]"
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
            className="rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:hover:bg-[#30263A]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => onConfirm(selectedReason)}
            className={`rounded-[10px] px-4 py-2 text-sm font-semibold transition-colors ${
              tone === 'danger'
                ? 'bg-[#B84A3E] text-[#FFFFFF] hover:bg-[#9E3D33]'
                : 'bg-[#30263A] text-[#FFFFFF] hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
