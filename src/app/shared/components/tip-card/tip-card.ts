import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { NutritionTip, MealType } from '../../models/tip.model';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { MealColorPipe } from '../../pipes/meal-color-pipe'; 

import { HighlightDirective } from '../../directives/highlight'; 

@Component({
  selector: 'health-tip-card',
  standalone: true,
  imports: [
    RouterLink, 
    CommonModule, 
    TruncatePipe, 
    MealColorPipe, 
    HighlightDirective
  ], 
  templateUrl: './tip-card.html',
  styleUrl: './tip-card.css'
})
export class TipCard {
  @Input() tip!: NutritionTip;
  @Output() btnClick = new EventEmitter<number>();

  public MealType = MealType;

  onBtnClick() {
    this.btnClick.emit(this.tip.id);
  }
}