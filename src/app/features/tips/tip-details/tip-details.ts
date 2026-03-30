import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterLink } from '@angular/router'; 
import { Observable } from 'rxjs';

import { NutritionTip } from '../../../shared/models/tip.model';
import { TipService } from '../../../shared/services/tip.service';

@Component({
  selector: 'app-tip-details',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './tip-details.html', 
  styleUrl: './tip-details.css'      
})
export class TipDetailsComponent implements OnInit {

  @Input() id!: string;

  public tip$!: Observable<NutritionTip | undefined>;

  private tipService = inject(TipService);

  ngOnInit(): void {
    this.tip$ = this.tipService.getTipById(this.id);
  }
}