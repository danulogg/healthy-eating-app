import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo'; 

@Component({
  selector: 'health-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  public footerConfig: AppInfo = {
    title: 'Поради щодо здорового харчування',
    year: new Date().getFullYear() 
  };
}