// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   
import { ReversePipe } from './reverse.pipe';    

@Component({
  selector: 'app-root',
  standalone: true,                
  imports: [CommonModule, ReversePipe],   
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'pipes-demo';

  today = new Date();
  message = 'hello class';
  price = 2599.5;
  percentValue = 0.786;
  items = ['Angular', 'React', 'Vue', 'Svelte'];

  data = new Promise<string>((resolve) => {
    setTimeout(() => resolve('Data loaded!'), 2000);
  });
}
