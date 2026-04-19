import { ChefHat } from "lucide-react";
import { useEffect } from "react";

interface Props {
  onDone: () => void;
}

export const SplashScreen = ({ onDone }: Props) => {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-gradient-warm px-6 text-primary-foreground">
      <div className="flex flex-1 flex-col items-center justify-center gap-5">
        <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-primary-foreground/15 backdrop-blur-sm shadow-soft">
          <ChefHat className="h-12 w-12" strokeWidth={2.2} />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">FoodieGalore</h1>
        <p className="text-base font-medium opacity-90">Smart Meals. Simple Steps.</p>
      </div>
      <div className="dot-loader mb-12 flex gap-2" aria-label="Loading">
        <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground" />
      </div>
    </div>
  );
};
