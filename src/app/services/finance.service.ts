import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Debt, FixedExpense, Goal, Movement } from '../models';

@Injectable({ providedIn: 'root' })
export class FinanceService {
  constructor(private auth: AuthService) {}

  private prefix(): string {
    const user = this.auth.getActiveUser();
    return `fp_${user?.id || 'guest'}_`;
  }

  private key(name: string): string {
    return this.prefix() + name;
  }

  private read<T>(name: string, fallback: T): T {
    const raw = localStorage.getItem(this.key(name));
    return raw ? JSON.parse(raw) as T : fallback;
  }

  private write<T>(name: string, value: T): void {
    localStorage.setItem(this.key(name), JSON.stringify(value));
  }

  today(): string {
    return new Date().toISOString().slice(0, 10);
  }

  money(value: number): string {
    return Number(value || 0).toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    });
  }

  incomes(): Movement[] { return this.read<Movement[]>('incomes', []); }
  expenses(): Movement[] { return this.read<Movement[]>('expenses', []); }
  fixedExpenses(): FixedExpense[] { return this.read<FixedExpense[]>('fixedExpenses', []); }
  debts(): Debt[] { return this.read<Debt[]>('debts', []); }
  goals(): Goal[] { return this.read<Goal[]>('goals', []); }

  addIncome(item: Omit<Movement, 'id'>): void {
    const list = this.incomes();
    list.push({ ...item, id: String(Date.now()) });
    this.write('incomes', list);
  }

  addExpense(item: Omit<Movement, 'id'>): void {
    const list = this.expenses();
    list.push({ ...item, id: String(Date.now()) });
    this.write('expenses', list);
  }

  addFixedExpense(item: Omit<FixedExpense, 'id'>): void {
    const list = this.fixedExpenses();
    list.push({ ...item, id: String(Date.now()) });
    this.write('fixedExpenses', list);
  }

  addDebt(item: Omit<Debt, 'id'>): void {
    const list = this.debts();
    list.push({ ...item, id: String(Date.now()) });
    this.write('debts', list);
  }

  addGoal(item: Omit<Goal, 'id'>): void {
    const list = this.goals();
    list.push({ ...item, id: String(Date.now()) });
    this.write('goals', list);
  }

  delete(name: 'incomes'|'expenses'|'fixedExpenses'|'debts'|'goals', id: string): void {
    const list = this.read<any[]>(name, []);
    this.write(name, list.filter(item => item.id !== id));
  }

  payFixedExpense(id: string): void {
    const list = this.fixedExpenses();
    const item = list.find(x => x.id === id);
    if (item) item.status = 'Pagado';
    this.write('fixedExpenses', list);
  }

  payDebt(id: string, amount: number): void {
    const list = this.debts();
    const item = list.find(x => x.id === id);
    if (item) item.paid = Math.min(item.total, item.paid + amount);
    this.write('debts', list);
  }

  addGoalSaving(id: string, amount: number): void {
    const list = this.goals();
    const item = list.find(x => x.id === id);
    if (item) item.current = Math.min(item.target, item.current + amount);
    this.write('goals', list);
  }

  sum(list: { amount?: number; total?: number; current?: number }[], field = 'amount'): number {
    return list.reduce((s, item: any) => s + Number(item[field] || 0), 0);
  }

  totalIncomes(): number { return this.sum(this.incomes()); }

  totalExpenses(): number {
    return this.sum(this.expenses()) + this.sum(this.fixedExpenses());
  }

  balance(): number { return this.totalIncomes() - this.totalExpenses(); }

  savingPercent(): number {
    const incomes = this.totalIncomes();
    if (incomes <= 0) return 0;
    return Math.round((Math.max(this.balance(), 0) / incomes) * 100);
  }

  mainGoal(): Goal | null {
    return this.goals()[0] || null;
  }

  mainExpenseCategory(): string {
    const map: Record<string, number> = {};
    [...this.expenses(), ...this.fixedExpenses()].forEach(x => {
      map[x.category] = (map[x.category] || 0) + Number(x.amount);
    });

    const max = Object.entries(map).sort((a, b) => b[1] - a[1])[0];
    return max ? `${max[0]} (${this.money(max[1])})` : 'Sin gastos registrados';
  }

  recommendedSavingAmount(): number {
    return Math.round(this.totalIncomes() * 0.20);
  }

  recommendation(): string {
    if (this.totalIncomes() <= 0) return 'Registra tus ingresos para calcular recomendaciones.';
    if (this.savingPercent() < 20) return 'Reduce gastos variables y procura ahorrar al menos el 20% de tus ingresos.';
    return 'Buen manejo financiero. Mantén el ahorro y fortalece tus metas.';
  }
}
