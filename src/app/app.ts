import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ExpenseService } from './expense.service';
import { FaNumberPipe } from './fa-number.pipe';
import { UpdateService } from './update.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FaNumberPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly expenseService = inject(ExpenseService);

  constructor() {
    inject(UpdateService).init();
  }
}