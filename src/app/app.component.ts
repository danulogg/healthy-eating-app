import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Footer } from './core/footer/footer';

import { TipList } from './features/tips/tip-list/tip-list'; 

@Component({
  selector: 'health-root',
  standalone: true,
  
  imports: [RouterOutlet, Header, Footer, TipList], 
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'healthy-eating-app';
}