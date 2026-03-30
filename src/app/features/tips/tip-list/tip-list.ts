import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs'; 

import { NutritionTip, MealType } from '../../../shared/models/tip.model'; 
import { TipCard } from '../../../shared/components/tip-card/tip-card';
import { TipService } from '../../../shared/services/tip.service'; 

@Component({
  selector: 'health-tip-list',
  standalone: true,
  imports: [TipCard, FormsModule, AsyncPipe], 
  templateUrl: './tip-list.html',
  styleUrl: './tip-list.css'
})
export class TipList implements OnInit {
  
  public tips$!: Observable<NutritionTip[]>; 
  
  public searchQuery: string = '';
  public selectedMealType: string = 'All';
  public mealTypes = Object.values(MealType);

  private tipService = inject(TipService);

  ngOnInit(): void {
    this.tips$ = this.tipService.getAllTips();
  }

  filterTips() {
    this.tipService.filterTips(this.searchQuery, this.selectedMealType);
  }

  handleCardAction(id: number) {
    this.tipService.deleteTip(id); 
  }

  resetFilters(inputElement: HTMLInputElement) {
    this.searchQuery = '';
    this.selectedMealType = 'All';
    this.filterTips(); 
    inputElement.focus();
  }
}