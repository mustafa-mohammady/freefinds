import { useEffect, useRef, type ReactNode } from 'react';
import { BoxIcon, CheckIcon, TrashIcon, WarningIcon } from './icons';

const icons = {
  delete: { icon: TrashIcon, circle: 'bg-red-50 text-red-700' },
  warning: { icon: WarningIcon, circle: 'bg-amber-50 text-amber-700' },
  check: { icon: CheckIcon, circle: 'bg-brand-light text-brand' },
  box: { icon: BoxIcon, circle: 'bg-brand-light text-brand' },
};

const confirmStyles = {
  red: 'bg-red-700 hover:bg-red-800',
  green: 'bg-brand hover:bg-brand-dark',
  dark: 'bg-ink hover:bg-black',
};

type ConfirmDialogProps = {
  open: boolean;
  icon: keyof typeof icons;
  title: string;
  children?: ReactNode;
  cancelLabel?: string;
  confirmLabel: string;
  confirmStyle?: keyof typeof confirmStyles;
  onCancel: () => void;
  onConfirm: () => void;
};

// One dialog for every "Are you sure?" question (issue #198).
// <dialog> darkens the page, closes with Esc and keeps the focus inside.
export default function ConfirmDialog({
  open,
  icon,
  title,
  children,
  cancelLabel = 'Cancel',
  confirmLabel,
  confirmStyle = 'green',
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [open]);

  const Icon = icons[icon].icon;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onCancel}
      aria-labelledby="confirm-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-8 text-ink shadow-xl backdrop:bg-black/40"
    >
      <span
        className={`flex size-12 items-center justify-center rounded-full ${icons[icon].circle}`}
      >
        <Icon className="size-6" />
      </span>
      <h2 id="confirm-title" className="mt-5 text-2xl font-bold">
        {title}
      </h2>
      <div className="mt-3 text-gray-700">{children}</div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold hover:bg-gray-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`rounded-lg px-5 py-2.5 font-semibold text-white ${confirmStyles[confirmStyle]}`}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
