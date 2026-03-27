import { Component } from '@angular/core';
// Імпортуємо наш масив з даними
import { NUTRITION_TIPS } from '../../../shared/mock-data';
import { NutritionTip } from '../../../shared/models/tip.model';
// Імпортуємо наш "Дурний" компонент картки
import { TipCard } from '../../../shared/components/tip-card/tip-card';

@Component({
  selector: 'health-tip-list',
  standalone: true,
  
  imports: [TipCard], 
  templateUrl: './tip-list.html',
  styleUrl: './tip-list.css'
})
export class TipList {
  
  public tips: NutritionTip[] = NUTRITION_TIPS;
}