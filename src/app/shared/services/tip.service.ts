import { Injectable } from '@angular/core';
import { NUTRITION_TIPS } from '../mock-data';

import { NutritionTip, FilterOptions } from '../models/tip.model';

import { BehaviorSubject, Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TipService {

  private allTips: NutritionTip[] = NUTRITION_TIPS;

  private tipsSubject$ = new BehaviorSubject<NutritionTip[]>(this.allTips);
  public tips$ = this.tipsSubject$.asObservable();

  private filterSubject$ = new BehaviorSubject<FilterOptions>({ query: '', mealType: 'All' });

  constructor() {
    this.filterSubject$.pipe(
      debounceTime(500), 
      
      distinctUntilChanged((prev, curr) => 
        JSON.stringify(prev) === JSON.stringify(curr) 
      ),
      
      map(options => {
        const lowerCaseQuery = options.query.toLowerCase().trim();
        
        return this.allTips.filter(tip => {
          const matchesSearch = tip.title.toLowerCase().includes(lowerCaseQuery);
          const matchesCategory = options.mealType === 'All' || tip.mealType === options.mealType;
          return matchesSearch && matchesCategory;
        });
      })
    ).subscribe(filteredResult => {
      this.tipsSubject$.next(filteredResult);
    });
  }

  getAllTips(): Observable<NutritionTip[]> {
    return this.tips$;
  }

  deleteTip(id: number): void {
    this.allTips = this.allTips.filter(tip => tip.id !== id);
    
    this.filterSubject$.next(this.filterSubject$.getValue());
    
    console.log(`Сервіс: Пораду з ID ${id} видалено.`);
  }

  filterTips(query: string, category: string): void {
    this.filterSubject$.next({ query: query, mealType: category });
  }

}