import { Injectable, computed, effect, signal } from '@angular/core';
import { Category, Expense, JALALI_MONTHS, isoToJalali, todayJalali } from './expense.model';

const STORAGE_KEY = 'expenses';

export interface YearMonth {
  jy: number;
  jm: number;
}

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private readonly _expenses = signal<Expense[]>(this.load());
  readonly expenses = this._expenses.asReadonly();

  private readonly currentMonth: YearMonth = {
    jy: todayJalali().jy,
    jm: todayJalali().jm,
  };

  private readonly _selectedMonth = signal<YearMonth>(this.currentMonth);
  readonly selectedMonth = this._selectedMonth.asReadonly();

  readonly monthName = computed(() => JALALI_MONTHS[this._selectedMonth().jm - 1]);

  readonly isCurrentMonth = computed(() => {
    const s = this._selectedMonth();
    return s.jy === this.currentMonth.jy && s.jm === this.currentMonth.jm;
  });

  readonly monthExpenses = computed(() => {
    const { jy, jm } = this._selectedMonth();
    return this._expenses()
      .filter((e) => {
        const j = isoToJalali(e.date);
        return j.jy === jy && j.jm === jm;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  });

  readonly monthTotal = computed(() =>
    this.monthExpenses().reduce((sum, e) => sum + e.amount, 0),
  );

  readonly categoryBreakdown = computed(() => {
    const total = this.monthTotal();
    if (total === 0) return [];

    const sums = new Map<Category, number>();
    for (const e of this.monthExpenses()) {
      sums.set(e.category, (sums.get(e.category) ?? 0) + e.amount);
    }

    return [...sums]
      .map(([category, sum]) => ({
        category,
        total: sum,
        percent: Math.round((sum / total) * 100),
      }))
      .sort((a, b) => b.total - a.total);
  });

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._expenses()));
      } catch {
        // اگه مرورگر اجازه‌ی ذخیره نداد، اپ نباید از کار بیفته
      }
    });
  }

  prevMonth() {
    this.shiftMonth(-1);
  }

  nextMonth() {
    if (!this.isCurrentMonth()) this.shiftMonth(1);
  }

  goToCurrentMonth() {
    this._selectedMonth.set(this.currentMonth);
  }

  private shiftMonth(delta: number) {
    this._selectedMonth.update(({ jy, jm }) => {
      const index = jy * 12 + (jm - 1) + delta;
      return { jy: Math.floor(index / 12), jm: (index % 12) + 1 };
    });
  }

  add(data: Omit<Expense, 'id'>) {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    this._expenses.update((list) => [expense, ...list]);
  }

  update(id: string, changes: Omit<Expense, 'id'>) {
    this._expenses.update((list) =>
      list.map((e) => (e.id === id ? { ...changes, id } : e)),
    );
  }

  remove(id: string) {
    this._expenses.update((list) => list.filter((e) => e.id !== id));
  }

  private load(): Expense[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}