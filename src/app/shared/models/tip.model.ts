export enum MealType {
  Breakfast = 'Сніданок',
  Lunch = 'Обід',
  Dinner = 'Вечеря',
  Snack = 'Перекус',
  Any = 'Будь-який час'
}

export interface Author {
  name: string;
  expertRole: string; 
}

export interface NutritionTip {
  id: number;                           
  title: string;                        
  description: string;                  
  imageUrl: string;                     
  rating: number;                       
  createdAt: Date;                      
  mealType: MealType;                   
  tags: string[];                       
  author?: Author;      
  isPopular: boolean;   
  isAvailable: boolean; 
}

// ДОДАНО: Інтерфейс для налаштувань фільтрації
export interface FilterOptions {
  query: string;
  mealType: string;
}