export const API_BASE =
  "https://75134144-97c9-4c32-9557-8ff19ff0582b-00-1xbg2r0cziqnx.picard.replit.dev";

export type ApiIngredient = { name: string; category: string };
export type ApiRecipe = {
  name: string;
  ingredients: string[];
  steps: string[];
  time: string;
  difficulty: string;
  image: string;
};

export async function fetchIngredients(): Promise<ApiIngredient[]> {
  const res = await fetch(`${API_BASE}/api/ingredients`);
  if (!res.ok) throw new Error(`Failed to load ingredients (${res.status})`);
  const data = await res.json();
  return data.ingredients ?? [];
}

export async function fetchRecipes(): Promise<ApiRecipe[]> {
  const res = await fetch(`${API_BASE}/api/recipes`);
  if (!res.ok) throw new Error(`Failed to load recipes (${res.status})`);
  const data = await res.json();
  return data.recipes ?? [];
}

export async function fetchRecipeByName(name: string): Promise<ApiRecipe | null> {
  const list = await fetchRecipes();
  return list.find((r) => r.name === name) ?? null;
}

export async function matchRecipes(ingredients: string[]): Promise<ApiRecipe[]> {
  const res = await fetch(`${API_BASE}/api/match`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients }),
  });
  if (!res.ok) throw new Error(`Failed to match recipes (${res.status})`);
  const data = await res.json();
  return data.matchedRecipes ?? [];
}
