import { Component } from '@angular/core';
import { NUTRITION_TIPS } from '../../../shared/mock-data';
import { NutritionTip } from '../../../shared/models/tip.model';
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

  handleCardAction(id: number) {
    console.log(`Користувач натиснув кнопку на статті з ID: ${id}`);
  }
}