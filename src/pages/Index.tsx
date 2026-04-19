import { useState } from "react";
import { SplashScreen } from "@/components/screens/SplashScreen";
import { IngredientScreen } from "@/components/screens/IngredientScreen";
import { RecipesScreen } from "@/components/screens/RecipesScreen";
import { CookingScreen } from "@/components/screens/CookingScreen";
import type { ApiRecipe } from "@/lib/api";

type Step = "splash" | "ingredients" | "recipes" | "cooking";

const Index = () => {
  const [step, setStep] = useState<Step>("ingredients");
  const [selected, setSelected] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<ApiRecipe | null>(null);

  return (
    <div className="mx-auto min-h-[100dvh] max-w-md bg-background">
      {step === "splash" && <SplashScreen onDone={() => setStep("ingredients")} />}
      {step === "ingredients" && (
        <IngredientScreen
          onNext={(s) => {
            setSelected(s);
            setStep("recipes");
          }}
        />
      )}
      {step === "recipes" && (
        <RecipesScreen
          selected={selected}
          onBack={() => setStep("ingredients")}
          onPick={(r) => {
            setRecipe(r);
            setStep("cooking");
          }}
        />
      )}
      {step === "cooking" && recipe && (
        <CookingScreen
          recipe={recipe}
          onBack={() => setStep("recipes")}
          onDone={() => setStep("recipes")}
          onStartOver={() => {
            setSelected([]);
            setRecipe(null);
            setStep("ingredients");
          }}
        />
      )}
    </div>
  );
};

export default Index;
