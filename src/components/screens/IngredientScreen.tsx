import { useEffect, useMemo, useState } from "react";
import { Search, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ProgressDots } from "@/components/ProgressDots";
import { fetchIngredients, type ApiIngredient } from "@/lib/api";

const SKELETON_GROUPS = [
  { widths: [70, 90, 64, 80, 56, 96, 72] },
  { widths: [80, 60, 88, 72, 64] },
  { widths: [72, 96, 60, 84, 68, 76] },
];

interface Props {
  onNext: (selected: string[]) => void;
}

export const IngredientScreen = ({ onNext }: Props) => {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [ingredients, setIngredients] = useState<ApiIngredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchIngredients()
      .then((items) => {
        if (!cancelled) setIngredients(items);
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
  }, []);

  const toggle = (item: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(item) ? next.delete(item) : next.add(item);
      return next;
    });
  };

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? ingredients.filter((i) => i.name.toLowerCase().includes(q))
      : ingredients;
    const map = new Map<string, string[]>();
    for (const i of filtered) {
      if (!map.has(i.category)) map.set(i.category, []);
      map.get(i.category)!.push(i.name);
    }
    return Array.from(map, ([name, items]) => ({ name, items }));
  }, [ingredients, query]);

  const handleNext = async () => {
    setSubmitting(true);
    try {
      onNext(Array.from(selected));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-gradient-soft">
      <header className="px-6 pb-4 pt-10">
        <h1 className="text-2xl font-bold text-foreground">What's In Your Kitchen?</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Select what you have — even one ingredient is enough.
        </p>
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ingredients…"
            className="h-12 rounded-2xl border-border/60 bg-card pl-11 shadow-card"
            disabled={loading || !!error}
          />
        </div>
      </header>

      <main className="flex-1 space-y-6 px-6 pb-32">
        {loading && (
          <div className="space-y-6" aria-busy="true" aria-label="Loading ingredients">
            {SKELETON_GROUPS.map((g, gi) => (
              <section key={gi}>
                <Skeleton className="mb-3 h-3 w-24" />
                <div className="flex flex-wrap gap-2.5">
                  {g.widths.map((w, i) => (
                    <Skeleton
                      key={i}
                      className="h-10 rounded-full"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="rounded-2xl border border-destructive/30 bg-card p-6 text-center shadow-card">
            <p className="text-sm font-medium text-destructive">{error}</p>
            <p className="mt-1 text-xs text-muted-foreground">Please try again later.</p>
          </div>
        )}

        {!loading && !error && grouped.map((cat) => (
          <section key={cat.name}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {cat.name}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {cat.items.map((item) => {
                const isOn = selected.has(item);
                return (
                  <button
                    key={item}
                    onClick={() => toggle(item)}
                    className={`group inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
                      isOn
                        ? "border-primary bg-primary text-primary-foreground shadow-soft scale-105 animate-scale-in"
                        : "border-border bg-card text-foreground hover:border-primary/40 hover:-translate-y-0.5"
                    }`}
                    aria-pressed={isOn}
                  >
                    {isOn && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    {item}
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        {!loading && !error && grouped.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            {ingredients.length === 0 ? "No ingredients available." : "No ingredients found."}
          </p>
        )}
      </main>

      <footer className="fixed inset-x-0 bottom-0 mx-auto max-w-md border-t border-border/40 bg-background/95 px-6 pb-6 pt-4 backdrop-blur">
        <ProgressDots total={4} active={1} />
        <Button
          size="lg"
          disabled={selected.size === 0 || submitting || loading}
          onClick={handleNext}
          className="mt-4 h-13 w-full rounded-2xl bg-gradient-warm py-6 text-base font-semibold shadow-soft hover:opacity-95"
        >
          Next {selected.size > 0 && `(${selected.size})`}
        </Button>
      </footer>
    </div>
  );
};
