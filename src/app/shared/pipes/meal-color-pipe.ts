import { Pipe, PipeTransform } from '@angular/core';
import { MealType } from '../models/tip.model';

@Pipe({
  name: 'mealColor',
  standalone: true
})
export class MealColorPipe implements PipeTransform {

  transform(value: MealType): string {
    switch (value) {
      case MealType.Breakfast:
        return '#FFD700'; 
      case MealType.Lunch:
        return '#FF8C00'; 
      case MealType.Dinner:
        return '#4682B4'; 
      case MealType.Snack:
        return '#32CD32'; 
      default:
        return '#808080'; 
    }
  }

}