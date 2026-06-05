export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Movement {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

export interface FixedExpense extends Movement {
  frequency: string;
  status: 'Pendiente' | 'Pagado' | 'Vencido';
}

export interface Debt {
  id: string;
  name: string;
  total: number;
  paid: number;
  dueDate: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  dueDate: string;
}
