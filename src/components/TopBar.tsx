interface TopBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export default function TopBar({ title = 'FinanceTrack', showBack = false, onBack }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline flex justify-between items-center w-full px-6 py-4">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 border border-outline"
          >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
        )}
        {!showBack && (
          <div className="text-primary font-bold text-2xl flex items-center gap-2">
            <span>◈</span>
          </div>
        )}
        <span className="font-headline font-extrabold text-[#1E293B] text-xl tracking-tight">
          {title}
        </span>
      </div>
      <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95 border border-outline">
        <span className="material-symbols-outlined">notifications</span>
      </button>
    </header>
  );
}
