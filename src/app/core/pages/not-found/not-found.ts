import { Component } from '@angular/core';
// 1. ДОДАНО: Імпортуємо RouterLink
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink], 
  templateUrl: './not-found.html', 
  styleUrl: './not-found.css'      
})
export class NotFoundComponent { }