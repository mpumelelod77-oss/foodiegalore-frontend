interface ProgressDotsProps {
  total: number;
  active: number;
}

export const ProgressDots = ({ total, active }: ProgressDotsProps) => {
  return (
    <div className="flex items-center justify-center gap-2" aria-label={`Step ${active + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-2 rounded-full transition-smooth ${
            i === active ? "w-6 bg-primary" : "w-2 bg-primary/25"
          }`}
        />
      ))}
    </div>
  );
};
