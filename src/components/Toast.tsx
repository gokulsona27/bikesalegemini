import {CheckCircle2, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';

export function Toast() {
  const {toast, dismissToast} = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex max-w-sm items-center gap-2.5 rounded-md border border-hairline bg-ink px-4 py-3 text-sm text-white shadow-lg"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E65C39]" aria-hidden="true" />
      <span className="font-medium">{toast.text}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-1 cursor-pointer text-neutral-400 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
