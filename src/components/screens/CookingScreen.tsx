import { useEffect, useState } from "react";
import { ArrowLeft, Clock, Check, ChefHat, Flame, Loader2, PartyPopper, RotateCcw, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressDots } from "@/components/ProgressDots";
import { SafeImage } from "@/components/SafeImage";
import { toast } from "sonner";
import { fetchRecipeByName, type ApiRecipe } from "@/lib/api";

interface Props {
  recipe: ApiRecipe;
  onBack: () => void;
  onDone: () => void;
  onStartOver: () => void;
}

export const CookingScreen = ({ recipe, onBack, onDone, onStartOver }: Props) => {
  const [finished, setFinished] = useState(false);
  const [details, setDetails] = useState<ApiRecipe>(recipe);
  const [loading, setLoading] = useState(!recipe.steps || recipe.steps.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setDetails(recipe);
    setStarted(false);
    setFinished(false);
    setCurrentStep(0);
    setCompleted(new Set());
    if (recipe.steps && recipe.steps.length > 0) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchRecipeByName(recipe.name)
      .then((full) => {
        if (cancelled) return;
        if (full) setDetails(full);
        else setError("Recipe details not found.");
      })
      .catch(() => !cancelled && setError("Unable to load recipes. Please try again."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [recipe]);

  const steps = details.steps && details.steps.length > 0 ? details.steps : [];
  const allDone = started && steps.length > 0 && completed.size === steps.length;

  const handleStart = () => {
    setStarted(true);
    setCurrentStep(0);
    toast.success("Let's cook! Follow along step by step.");
  };

  const handleNext = () => {
    setCompleted((prev) => new Set(prev).add(currentStep));
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleDone = () => {
    toast.success(`${details.name} complete. Enjoy! 🎉`);
    setFinished(true);
  };

  const jumpToStep = (i: number) => {
    if (!started) return;
    setCurrentStep(i);
  };

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-gradient-soft">
      {finished && (
        <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col items-center justify-center bg-background/95 px-6 backdrop-blur animate-fade-in">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-warm shadow-soft animate-scale-in">
            <PartyPopper className="h-10 w-10 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <h2 className="mt-6 text-center text-2xl font-bold text-foreground">
            You're done! Enjoy your meal 🎉
          </h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {details.name} is ready. Bon appétit!
          </p>
          <div className="mt-8 flex w-full flex-col gap-3">
            <Button
              size="lg"
              onClick={onDone}
              className="h-13 w-full rounded-2xl bg-gradient-warm py-6 text-base font-semibold shadow-soft hover:opacity-95"
            >
              <Utensils className="mr-2 h-4 w-4" />
              Try another recipe
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onStartOver}
              className="h-13 w-full rounded-2xl border-border bg-card py-6 text-base font-semibold hover:bg-secondary"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Start over
            </Button>
          </div>
        </div>
      )}
      {/* Hero image */}
      <div className="relative h-56 w-full overflow-hidden bg-secondary">
        <SafeImage
          src={details.image}
          alt={details.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
        <button
          onClick={onBack}
          className="absolute left-4 top-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-card/95 shadow-card transition-smooth hover:bg-secondary"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>

      <header className="-mt-10 px-6">
        <div className="rounded-2xl bg-card p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Let's cook</p>
          <h1 className="mt-0.5 text-2xl font-bold text-foreground">{details.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Step-by-step cooking guide</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {details.time && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                <Clock className="h-3.5 w-3.5" />
                {details.time}
              </span>
            )}
            {details.difficulty && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                <Flame className="h-3.5 w-3.5" />
                {details.difficulty}
              </span>
            )}
            {steps.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <ChefHat className="h-3.5 w-3.5" />
                {steps.length} steps
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-40 pt-6">
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="mt-3 text-sm">Loading recipe…</p>
          </div>
        )}
        {error && !loading && (
          <div className="rounded-2xl border border-destructive/30 bg-card p-6 text-center shadow-card">
            <p className="text-sm font-medium text-destructive">{error}</p>
            <p className="mt-1 text-xs text-muted-foreground">Please go back and try again.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Ingredients
              </h2>
              <ul className="space-y-1.5 rounded-2xl bg-card p-4 shadow-card">
                {details.ingredients.map((ing) => (
                  <li key={ing} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {ing}
                  </li>
                ))}
              </ul>
            </section>

            {steps.length > 0 && (
              <section className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    Steps
                  </h2>
                  {started && (
                    <span className="text-xs font-semibold text-primary">
                      Step {Math.min(currentStep + 1, steps.length)} of {steps.length}
                    </span>
                  )}
                </div>
                <ol className="space-y-3">
                  {steps.map((step, i) => {
                    const isDone = completed.has(i);
                    const isCurrent = started && i === currentStep && !allDone;
                    return (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => jumpToStep(i)}
                          disabled={!started}
                          className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-smooth ${
                            isCurrent
                              ? "border-primary bg-card shadow-soft ring-2 ring-primary/30"
                              : isDone
                              ? "border-primary/30 bg-accent/50"
                              : "border-border/60 bg-card shadow-card"
                          } ${started ? "cursor-pointer" : "cursor-default opacity-90"}`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-smooth ${
                              isDone
                                ? "bg-primary text-primary-foreground"
                                : isCurrent
                                ? "bg-gradient-warm text-primary-foreground"
                                : "bg-secondary text-secondary-foreground"
                            }`}
                          >
                            {isDone ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                          </span>
                          <p
                            className={`text-sm leading-relaxed ${
                              isDone
                                ? "text-muted-foreground line-through"
                                : isCurrent
                                ? "font-medium text-foreground"
                                : "text-foreground"
                            }`}
                          >
                            {step}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="fixed inset-x-0 bottom-0 mx-auto max-w-md border-t border-border/40 bg-background/95 px-6 pb-6 pt-4 backdrop-blur">
        <ProgressDots total={4} active={3} />
        {!started ? (
          <Button
            size="lg"
            onClick={handleStart}
            disabled={loading || steps.length === 0}
            className="mt-4 h-13 w-full rounded-2xl bg-gradient-warm py-6 text-base font-semibold shadow-soft hover:opacity-95 disabled:opacity-60"
          >
            Start Cooking
          </Button>
        ) : allDone ? (
          <Button
            size="lg"
            onClick={handleDone}
            className="mt-4 h-13 w-full rounded-2xl bg-gradient-warm py-6 text-base font-semibold shadow-soft hover:opacity-95"
          >
            Mark as Done
          </Button>
        ) : (
          <Button
            size="lg"
            onClick={handleNext}
            className="mt-4 h-13 w-full rounded-2xl bg-gradient-warm py-6 text-base font-semibold shadow-soft hover:opacity-95"
          >
            {currentStep === steps.length - 1 ? "Finish Last Step" : "Next Step"}
          </Button>
        )}
      </footer>
    </div>
  );
};
