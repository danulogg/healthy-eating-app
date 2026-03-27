import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo'; // Імпортуємо наш інтерфейс

@Component({
  selector: 'health-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  // Створюємо публічну змінну і одразу її ініціалізуємо
  public headerConfig: AppInfo = {
    title: 'Поради щодо здорового харчування',
    year: 2026
  };
}