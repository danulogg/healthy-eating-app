import { Component, Input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common'; 
import { NutritionTip } from '../../models/tip.model';

@Component({
  selector: 'health-tip-card',
  standalone: true,
  
  imports: [DatePipe, DecimalPipe], 
  templateUrl: './tip-card.html',
  styleUrl: './tip-card.css'
})
export class TipCard {
  @Input({ required: true }) tip!: NutritionTip;
}