
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common'; 
import { NutritionTip, MealType } from '../../models/tip.model';

@Component({
  selector: 'health-tip-card',
  standalone: true,
  imports: [DatePipe, DecimalPipe], 
  templateUrl: './tip-card.html',
  styleUrl: './tip-card.css'
})
export class TipCard {
  @Input({ required: true }) tip!: NutritionTip;
  public MealType = MealType;

  @Output() btnClick = new EventEmitter<number>();

  onBtnClick() {
    
    this.btnClick.emit(this.tip.id); 
  }
}