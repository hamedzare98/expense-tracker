import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExpenseService } from '../expense.service';
import { ExpenseForm } from '../expense-form/expense-form';
import { CategorySummary } from '../category-summary/category-summary';
import { FaNumberPipe } from '../fa-number.pipe';

@Component({
  selector: 'app-dashboard',
  imports: [ExpenseForm, CategorySummary, RouterLink, FaNumberPipe],
  template: `
    <div class="grid gap-6 lg:grid-cols-2 items-start">
      <div class="lg:sticky lg:top-6 bg-white rounded-3xl shadow-xl shadow-slate-200/70 p-6">
        <app-expense-form (submitted)="expenseService.add($event)" />
      </div>

      <div class="flex flex-col gap-6">
        <app-category-summary />

        <a routerLink="/expenses"
          class="group flex items-center justify-between gap-4 rounded-3xl bg-white p-6
                 shadow-xl shadow-slate-200/70 transition hover:ring-2 hover:ring-emerald-500/30">
          <span>
            <span class="block font-bold">همه‌ی خرج‌های {{ expenseService.monthName() }}</span>
            <span class="mt-1 block text-sm text-slate-400">
              @if (expenseService.monthExpenses().length) {
                {{ expenseService.monthExpenses().length | faNumber }} مورد · جستجو، ویرایش و حذف
              } @else {
                هنوز خرجی ثبت نشده
              }
            </span>
          </span>
          <span class="grid size-10 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700
                       transition group-hover:-translate-x-1">
            <svg class="size-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  `,
})
export class Dashboard {
  protected readonly expenseService = inject(ExpenseService);
}