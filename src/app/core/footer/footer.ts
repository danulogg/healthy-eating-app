import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo'; // Імпортуємо інтерфейс

@Component({
  selector: 'health-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  // Ініціалізуємо змінну, отримуючи поточний рік динамічно
  public footerConfig: AppInfo = {
    title: 'Поради щодо здорового харчування',
    year: new Date().getFullYear() // Отримає 2026 (або поточний рік) автоматично
  };
}