import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent,
  IonGrid, IonRow, IonCol, IonButton
} from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';
import { FinanceService } from '../services/finance.service';

@Component({
  standalone: true,
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonGrid, IonRow, IonCol, IonButton],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"><ion-menu-button></ion-menu-button></ion-buttons>
        <ion-title>Dashboard</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <h2>¡Hola, {{ auth.getActiveUser()?.name }}! 👋</h2>
        <p>Resumen financiero</p>

        <div class="card balance">
          <p>Balance actual</p>
          <h1>{{ finance.money(finance.balance()) }}</h1>
        </div>

        <ion-grid>
          <ion-row>
            <ion-col size="6">
              <div class="card metric success">
                <h3>Ingresos</h3>
                <h2>{{ finance.money(finance.totalIncomes()) }}</h2>
              </div>
            </ion-col>
            <ion-col size="6">
              <div class="card metric danger">
                <h3>Gastos</h3>
                <h2>{{ finance.money(finance.totalExpenses()) }}</h2>
              </div>
            </ion-col>
          </ion-row>
        </ion-grid>

        <div class="card">
          <h3>Porcentaje de ahorro</h3>
          <h2>{{ finance.savingPercent() }}%</h2>
          <div class="progress"><div [style.width.%]="finance.savingPercent()"></div></div>
        </div>

        <div class="card">
          <h3>Meta principal</h3>
          @if (finance.mainGoal(); as goal) {
            <h2>{{ goal.name }}</h2>
            <p>{{ finance.money(goal.current) }} / {{ finance.money(goal.target) }}</p>
            <div class="progress"><div [style.width.%]="goalProgress(goal)" style="background:#6c3df4"></div></div>
            <p>{{ goalProgress(goal) }}%</p>
          } @else {
            <p>No tienes una meta principal registrada.</p>
            <ion-button expand="block" routerLink="/app/metas">Crear meta</ion-button>
          }
        </div>

        <div class="quick-grid">
          <ion-button routerLink="/app/ingresos">➕ Nuevo ingreso</ion-button>
          <ion-button color="danger" routerLink="/app/gastos">➖ Nuevo gasto</ion-button>
          <ion-button color="warning" routerLink="/app/deudas">💳 Nueva deuda</ion-button>
          <ion-button color="success" routerLink="/app/reportes">📊 Reportes</ion-button>
        </div>
      </div>
    </ion-content>
  `
})
export class DashboardPage {
  constructor(public auth: AuthService, public finance: FinanceService) {}

  goalProgress(goal: { current: number; target: number }): number {
    return goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
  }
}
