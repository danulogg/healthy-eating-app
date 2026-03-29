import { Injectable } from '@angular/core';
import { NUTRITION_TIPS } from '../mock-data';
import { NutritionTip } from '../models/tip.model';

@Injectable({
  providedIn: 'root'
})
export class TipService {

  private tips: NutritionTip[] = NUTRITION_TIPS;

  constructor() { }

  getAllTips(): NutritionTip[] {
    return [...this.tips];
  }

  getTipById(id: number): NutritionTip | undefined {
    return this.tips.find(tip => tip.id === id);
  }

  deleteTip(id: number): void {
    this.tips = this.tips.filter(tip => tip.id !== id);
    
    console.log(`Сервіс: Пораду з ID ${id} успішно видалено з бази.`);
  }

  filterTips(query: string, category: string): NutritionTip[] {
    const lowerCaseQuery = query.toLowerCase().trim();

    return this.tips.filter(tip => {
      const matchesSearch = tip.title.toLowerCase().includes(lowerCaseQuery);
      const matchesCategory = category === 'All' || tip.mealType === category;

      return matchesSearch && matchesCategory;
    });
  }

}
