import { useEffect, useState } from "react";
import { ArrowLeft, UtensilsCrossed, Sparkles } from "lucide-react";
import { ProgressDots } from "@/components/ProgressDots";
import { SafeImage } from "@/components/SafeImage";
import { Skeleton } from "@/components/ui/skeleton";
import { matchRecipes, type ApiRecipe } from "@/lib/api";

const SUGGESTED = ["Eggs", "Banana", "Chicken"];

interface Props {
  selected: string[];
  onBack: () => void;
  onPick: (r: ApiRecipe) => void;
}

export const RecipesScreen = ({ selected, onBack, onPick }: Props) => {
  const [recipes, setRecipes] = useState<ApiRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<{ name: string; isTop: boolean } | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    matchRecipes(selected)
      .then((r) => {
        if (!cancelled) setRecipes(r);
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load recipes. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selected]);

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-gradient-soft">
      {confirm && (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto flex max-w-md justify-center px-6">
          <div className="animate-scale-in rounded-2xl bg-gradient-warm px-4 py-3 text-center text-primary-foreground shadow-soft">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wide opacity-90">
              <Sparkles className="h-3.5 w-3.5" />
              You selected
            </div>
            <p className="mt-1 text-sm font-bold">
              {selected.length > 0 ? selected.join(" + ") : "your ingredients"} → {confirm.name}
            </p>
            {confirm.isTop && (
              <p className="mt-0.5 text-[11px] font-medium opacity-90">This is your best match</p>
            )}
          </div>
        </div>
      )}
      <header className="px-6 pb-4 pt-10">
        <button
          onClick={onBack}
          className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-card transition-smooth hover:bg-secondary"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-bold text-foreground">Here's what you can make</h1>
        {selected.length > 0 ? (
          <div className="mt-2 rounded-2xl bg-accent/60 px-3 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-accent-foreground/80">
              Your ingredients
            </p>
            <p className="mt-0.5 text-sm font-semibold text-accent-foreground">
              {selected.join(", ")}
            </p>
          </div>
        ) : (
          <p className="mt-1.5 text-sm text-muted-foreground">Based on what you have…</p>
        )}
      </header>

      <main className="flex-1 space-y-4 px-6 pb-28">
        {loading && (
          <div className="space-y-4" aria-busy="true" aria-label="Finding recipes">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-3xl bg-card shadow-card"
              >
                <Skeleton className={`w-full ${i === 0 ? "aspect-[16/10]" : "aspect-[16/9]"} rounded-none`} />
                <div className={i === 0 ? "p-6" : "p-5"}>
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="mt-3 h-3 w-full" />
                  <Skeleton className="mt-2 h-3 w-4/5" />
                  <div className="mt-4 flex gap-2">
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="rounded-2xl border border-destructive/30 bg-card p-6 text-center shadow-card">
            <p className="text-sm font-medium text-destructive">{error}</p>
            <p className="mt-1 text-xs text-muted-foreground">Please try again.</p>
          </div>
        )}

        {!loading && !error && recipes.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-3xl bg-card p-8 text-center shadow-card">
            <UtensilsCrossed className="h-8 w-8 text-muted-foreground" />
            <h3 className="mt-3 text-base font-semibold text-foreground">No recipes found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try selecting different ingredients.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Popular picks
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {SUGGESTED.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
            <button
              onClick={onBack}
              className="mt-5 rounded-full bg-gradient-warm px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:opacity-95"
            >
              Adjust ingredients
            </button>
          </div>
        )}

        {!loading && !error && (() => {
          const selectedLower = selected.map((s) => s.toLowerCase());
          const isMatch = (ing: string) =>
            selectedLower.some(
              (s) => ing.toLowerCase().includes(s) || s.includes(ing.toLowerCase())
            );
          const ranked = recipes
            .map((r) => ({ r, matchCount: r.ingredients.filter(isMatch).length }))
            .sort((a, b) => b.matchCount - a.matchCount);

          return ranked.map(({ r, matchCount }, idx) => {
            const isTop = idx === 0 && matchCount > 0;
            return (
              <button
                key={r.name}
                onClick={() => {
                  setConfirm({ name: r.name, isTop });
                  window.setTimeout(() => onPick(r), 900);
                }}
                className={`group relative block w-full overflow-hidden rounded-3xl bg-card text-left shadow-card transition-smooth hover:-translate-y-0.5 hover:shadow-soft animate-fade-in ${
                  isTop ? "ring-2 ring-primary/60 shadow-soft" : ""
                }`}
              >
                {isTop && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-warm px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground shadow-soft">
                    ★ Best match
                  </span>
                )}
                {!isTop && matchCount > 0 && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-card/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-foreground shadow-card backdrop-blur">
                    Good match
                  </span>
                )}
                <div className={`w-full overflow-hidden bg-secondary ${isTop ? "aspect-[16/10]" : "aspect-[16/9]"}`}>
                  <SafeImage
                    src={r.image}
                    alt={r.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                  />
                </div>
                <div className={isTop ? "p-6" : "p-5"}>
                  <h3 className={`font-semibold text-foreground ${isTop ? "text-xl" : "text-lg"}`}>
                    {r.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
                    {r.ingredients.map((ing, i) => (
                      <span
                        key={ing + i}
                        className={isMatch(ing) ? "font-bold text-primary" : ""}
                      >
                        {ing}
                        {i < r.ingredients.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                  {matchCount > 0 && (
                    <div
                      className={`mt-3 rounded-2xl px-3 py-2 ${
                        isTop ? "border border-primary/30 bg-accent" : "bg-accent/60"
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-accent-foreground/80">
                        Why this recipe?
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-accent-foreground">
                        Matches {matchCount} of your ingredient{matchCount === 1 ? "" : "s"}
                      </p>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {r.time && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                        {r.time}
                      </span>
                    )}
                    {r.difficulty && (
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                        {r.difficulty}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          });
        })()}
      </main>

      <footer className="fixed inset-x-0 bottom-0 mx-auto max-w-md border-t border-border/40 bg-background/95 px-6 pb-6 pt-4 backdrop-blur">
        <ProgressDots total={4} active={2} />
      </footer>
    </div>
  );
};
