import { NutritionTip, MealType } from './models/tip.model';

export const NUTRITION_TIPS: NutritionTip[] = [
  {
    id: 1, title: 'Ідеальний сніданок з вівсянки', description: 'Вівсянка довгого варіння дарує енергію на весь день.', imageUrl: 'https://placehold.co/600x400/4CAF50/white?text=Вівсянка', rating: 4.8, createdAt: new Date('2025-10-15T08:30:00'), mealType: MealType.Breakfast, tags: ['вівсянка', 'енергія'], author: { name: 'Олена Коваленко', expertRole: 'Нутриціолог' },
    isPopular: true, isAvailable: true 
  },
  {
    id: 2, title: 'Здоровий перекус на роботі', description: 'Жменя мигдалю та одне зелене яблуко допоможуть втамувати голод.', imageUrl: 'https://placehold.co/600x400/FFC107/333?text=Перекус', rating: 4.5, createdAt: new Date('2025-11-02T14:15:00'), mealType: MealType.Snack, tags: ['горіхи', 'офіс'], author: { name: 'Максим Сидоренко', expertRole: 'Дієтолог' },
    isPopular: false, isAvailable: true 
  },
  {
    id: 3, title: 'Легка та білкова вечеря', description: 'Запечене філе індички зі свіжим салатом — найкращий вибір для вечора.', imageUrl: 'https://placehold.co/600x400/FF5722/white?text=Вечеря', rating: 4.9, createdAt: new Date('2025-12-20T19:00:00'), mealType: MealType.Dinner, tags: ['білок', 'мʼязи'], author: { name: 'Ігор Мельник', expertRole: 'Фітнес-тренер' },
    isPopular: true, isAvailable: false 
  },
  {
    id: 4, title: 'Водний баланс: база здоровʼя', description: 'Не забувайте пити чисту воду протягом дня.', imageUrl: 'https://placehold.co/600x400/03A9F4/white?text=Вода', rating: 5.0, createdAt: new Date('2026-01-10T07:00:00'), mealType: MealType.Any, tags: ['вода', 'гідратація'], 
    isPopular: false, isAvailable: true 
  },
  {
    id: 5, title: 'Чому варто їсти суп на обід?', description: 'Теплі супи-пюре з овочів покращують перистальтику кишечника.', imageUrl: 'https://placehold.co/600x400/8BC34A/333?text=Суп', rating: 4.2, createdAt: new Date('2026-02-05T12:45:00'), mealType: MealType.Lunch, tags: ['суп', 'травлення'], author: { name: 'Анна Ткач', expertRole: 'Гастроентеролог' },
    isPopular: false, isAvailable: false 
  },
  {
    id: 6, title: 'Яйця: ідеальний старт дня', description: 'Два варені яйця або омлет дадуть вам відчуття ситості.', imageUrl: 'https://placehold.co/600x400/FFEB3B/333?text=Яйця', rating: 4.7, createdAt: new Date('2026-03-22T09:10:00'), mealType: MealType.Breakfast, tags: ['яйця', 'ситість'], author: { name: 'Максим Сидоренко', expertRole: 'Дієтолог' },
    isPopular: true, isAvailable: true 
  }
];