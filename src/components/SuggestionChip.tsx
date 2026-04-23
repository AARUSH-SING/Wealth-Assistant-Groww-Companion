interface SuggestionChipProps {
  label: string;
  onClick: () => void;
}

export const SuggestionChip = ({ label, onClick }: SuggestionChipProps) => (
  <button
    onClick={onClick}
    className="shrink-0 px-3.5 py-2 rounded-full bg-card border border-border text-xs font-medium text-foreground hover:border-primary/40 hover:bg-primary-soft transition-smooth"
  >
    {label}
  </button>
);
