import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name: string = '';
  date: string = '';
  amount: number = 0;

  show: boolean = false;

  saveName(val: string) {
    this.name = val;
  }

  showResult() {
    this.show = true;
    console.log(this.show);
  }
}
