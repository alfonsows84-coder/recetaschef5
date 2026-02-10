
export type Screen = 'home' | 'plan' | 'recipes' | 'pantry' | 'list' | 'scanner' | 'import' | 'notifications' | 'settings' | 'recipe-detail';

export type MealTime = 'breakfast' | 'lunch' | 'dinner';

export interface WeeklyPlan {
  [dayIndex: number]: {
    breakfast?: string; // ID de la receta
    lunch?: string;
    dinner?: string;
  };
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  time: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  category: string;
  isFavorite?: boolean;
  tags: string[];
  ingredients: { name: string; amount: string; used?: boolean }[];
  steps: string[];
  nutritionalInfo?: {
    kcal: number;
    protein: string;
    carbs: string;
    fats: string;
  };
}

export interface PantryItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  buyDate: string;
  expiryDate: string;
  status: 'fresh' | 'warning' | 'critical';
  icon: string;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  quantity: string;
  originalPrice?: number;
  discountNote?: string;
  completed: boolean;
}

export interface Supermarket {
  id: string;
  name: string;
  logo: string;
  items: ShopItem[];
  subtotal: number;
  isBestOption?: boolean;
}
