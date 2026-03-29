import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

import { NutritionTip, MealType } from '../../../shared/models/tip.model'; 
import { TipCard } from '../../../shared/components/tip-card/tip-card';
import { TipService } from '../../../shared/services/tip.service'; 

@Component({
  selector: 'health-tip-list',
  standalone: true,
  imports: [TipCard, FormsModule], 
  templateUrl: './tip-list.html',
  styleUrl: './tip-list.css'
})
export class TipList implements OnInit {
  
  public filteredTips: NutritionTip[] = []; 
  
  public searchQuery: string = '';
  public selectedMealType: string = 'All';
  public mealTypes = Object.values(MealType);

  private tipService = inject(TipService);

  ngOnInit(): void {
    this.filterTips();
    console.log('Дані успішно завантажено з сервісу!');
  }

  filterTips() {
    this.filteredTips = this.tipService.filterTips(this.searchQuery, this.selectedMealType);
  }

  handleCardAction(id: number) {
    this.tipService.deleteTip(id); 
    this.filterTips();             
    console.log(`Пораду з ID ${id} видалено. Інтерфейс оновлено!`);
  }

  resetFilters(inputElement: HTMLInputElement) {
    this.searchQuery = '';
    this.selectedMealType = 'All';
    this.filterTips();
    inputElement.focus();
  }
}