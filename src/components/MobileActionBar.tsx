import { business } from '../config/business';

interface MobileActionBarProps {
  hidden: boolean;
  onOpenBooking: () => void;
}

export function MobileActionBar({ hidden, onOpenBooking }: MobileActionBarProps) {
  if (hidden) {
    return null;
  }

  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[var(--copper)] bg-[var(--obsidian)] text-[var(--alabaster)]"
      data-surface="obsidian"
    >
      <button
        type="button"
        onClick={onOpenBooking}
        className="flex items-center justify-between px-4 py-3.5 bg-[var(--copper)] text-[var(--alabaster)] text-[11px] font-medium uppercase tracking-[0.16em] cursor-pointer"
      >
        <span>{business.bookingModal.mobileBarBookLabel}</span>
        <span aria-hidden="true">→</span>
      </button>

      <a
        href={business.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between px-4 py-3.5 border-l border-[var(--line-light)] text-[var(--alabaster)] text-[11px] font-medium uppercase tracking-[0.16em]"
      >
        <span>{business.contact.whatsappLabel}</span>
        <span aria-hidden="true" className="text-[var(--copper-on-dark)]">
          ↗
        </span>
      </a>
    </div>
  );
}
