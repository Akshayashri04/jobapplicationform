import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Apply } from './apply/apply';

@Component({
  selector: 'app-root',
  imports: [Apply],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jobapplication');
}
