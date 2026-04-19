import pancakes from "@/assets/recipe-pancakes.jpg";
import pasta from "@/assets/recipe-pasta.jpg";
import chickenRice from "@/assets/recipe-chicken-rice.jpg";

export type Recipe = {
  id: string;
  name: string;
  image: string;
  preview: string;
  tag: string;
  time: string;
  ingredients: string[];
  steps: string[];
  matchOn: string[];
};

export const RECIPES: Recipe[] = [
  {
    id: "banana-pancakes",
    name: "Banana Pancakes",
    image: pancakes,
    preview: "Banana, Eggs, a pinch of Salt",
    tag: "Quick",
    time: "15 min",
    ingredients: ["1 ripe banana", "2 eggs", "Pinch of salt", "1 tsp oil"],
    steps: [
      "Mash the banana in a bowl until smooth.",
      "Crack in the eggs and whisk well with a pinch of salt.",
      "Heat a non-stick pan with a little oil over medium heat.",
      "Pour small amounts of batter; cook 1–2 minutes per side until golden.",
    ],
    matchOn: ["Banana", "Eggs", "Salt", "Oil"],
  },
  {
    id: "tomato-spinach-pasta",
    name: "Tomato Spinach Pasta",
    image: pasta,
    preview: "Pasta, Tomato, Spinach, Cheese",
    tag: "Healthy",
    time: "20 min",
    ingredients: ["200g pasta", "2 tomatoes, diced", "1 cup spinach", "Cheese to taste", "Salt & pepper"],
    steps: [
      "Boil pasta in salted water until al dente, then drain.",
      "Sauté diced tomatoes in oil for 3 minutes.",
      "Add spinach and cook until wilted.",
      "Toss in pasta, season with salt and pepper, top with cheese.",
    ],
    matchOn: ["Pasta", "Tomato", "Spinach", "Cheese", "Salt", "Pepper", "Oil"],
  },
  {
    id: "chicken-rice-bowl",
    name: "Chicken Rice Bowl",
    image: chickenRice,
    preview: "Chicken, Rice, Onion, Spices",
    tag: "Hearty",
    time: "30 min",
    ingredients: ["1 chicken breast, cubed", "1 cup rice", "1 onion, sliced", "Salt, pepper, oil"],
    steps: [
      "Cook rice according to package directions.",
      "Heat oil in a pan and sauté onions until golden.",
      "Add chicken cubes, season with salt and pepper, cook through.",
      "Serve chicken and onions over warm rice.",
    ],
    matchOn: ["Chicken", "Rice", "Onion", "Salt", "Pepper", "Oil"],
  },
];

export const INGREDIENT_CATEGORIES: { name: string; items: string[] }[] = [
  { name: "Vegetables", items: ["Tomato", "Onion", "Spinach"] },
  { name: "Proteins", items: ["Chicken", "Eggs", "Lentils"] },
  { name: "Grains", items: ["Rice", "Pasta", "Bread"] },
  { name: "Dairy", items: ["Cheese", "Milk", "Yogurt"] },
  { name: "Fruits", items: ["Banana", "Apple", "Orange"] },
  { name: "Spices & Others", items: ["Salt", "Pepper", "Oil"] },
];
