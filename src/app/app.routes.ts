import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'splash', pathMatch: 'full' },
  { path: 'splash', loadComponent: () => import('./pages/splash.page').then(m => m.SplashPage) },
  { path: 'onboarding', loadComponent: () => import('./pages/onboarding.page').then(m => m.OnboardingPage) },
  { path: 'login', loadComponent: () => import('./pages/login.page').then(m => m.LoginPage) },
  { path: 'registro', loadComponent: () => import('./pages/register.page').then(m => m.RegisterPage) },
  { path: 'recuperar', loadComponent: () => import('./pages/recover.page').then(m => m.RecoverPage) },
  { path: 'app', loadComponent: () => import('./tabs/tabs.page').then(m => m.TabsPage), children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', loadComponent: () => import('./pages/dashboard.page').then(m => m.DashboardPage) },
    { path: 'ingresos', loadComponent: () => import('./pages/incomes.page').then(m => m.IncomesPage) },
    { path: 'gastos', loadComponent: () => import('./pages/expenses.page').then(m => m.ExpensesPage) },
    { path: 'gastos-fijos', loadComponent: () => import('./pages/fixed-expenses.page').then(m => m.FixedExpensesPage) },
    { path: 'deudas', loadComponent: () => import('./pages/debts.page').then(m => m.DebtsPage) },
    { path: 'metas', loadComponent: () => import('./pages/goals.page').then(m => m.GoalsPage) },
    { path: 'reportes', loadComponent: () => import('./pages/reports.page').then(m => m.ReportsPage) },
    { path: 'analisis', loadComponent: () => import('./pages/analysis.page').then(m => m.AnalysisPage) },
    { path: 'perfil', loadComponent: () => import('./pages/profile.page').then(m => m.ProfilePage) },
    { path: 'configuracion', loadComponent: () => import('./pages/settings.page').then(m => m.SettingsPage) }
  ] },
  { path: '**', redirectTo: 'splash' }
];
