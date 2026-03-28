import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

import { NUTRITION_TIPS } from '../../../shared/mock-data';
import { NutritionTip, MealType } from '../../../shared/models/tip.model'; 
import { TipCard } from '../../../shared/components/tip-card/tip-card';

@Component({
  selector: 'health-tip-list',
  standalone: true,
  imports: [TipCard, FormsModule], 
  templateUrl: './tip-list.html',
  styleUrl: './tip-list.css'
})
export class TipList {
  public allTips: NutritionTip[] = NUTRITION_TIPS;
  public filteredTips: NutritionTip[] = this.allTips; 
  
  public searchQuery: string = '';
  public selectedMealType: string = 'All';

  public mealTypes = Object.values(MealType);

  filterTips() {
    const query = this.searchQuery.toLowerCase().trim();

    this.filteredTips = this.allTips.filter(tip => {
      const matchesSearch = tip.title.toLowerCase().includes(query);
      
      const matchesCategory = this.selectedMealType === 'All' || tip.mealType === this.selectedMealType;

      return matchesSearch && matchesCategory;
    });
  }

  handleCardAction(id: number) {
    console.log(`Користувач натиснув кнопку на статті з ID: ${id}`);
  }

  // --- ДОДАВАТИ СЮДИ (Метод для Етапу 5) ---
  resetFilters(inputElement: HTMLInputElement) {
    this.searchQuery = '';          // Очищаємо текст
    this.selectedMealType = 'All';  // Скидаємо категорію
    
    this.filterTips();              // Оновлюємо список порад
    
    inputElement.focus();           // Повертаємо курсор в інпут
  }
}