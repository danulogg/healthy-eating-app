export interface Category {
  id: number;
  name: string;
}

export interface NutritionTip {
  id: number;
  title: string;
  shortDescription: string;
  fullContent: string;
  category: Category;
  imageUrl?: string;
  caloriesInfo?: number;
}