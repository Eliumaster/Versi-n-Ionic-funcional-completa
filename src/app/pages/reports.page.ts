import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent } from '@ionic/angular/standalone';
import { FinanceService } from '../services/finance.service';

@Component({
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"><ion-menu-button></ion-menu-button></ion-buttons>
        <ion-title>Reportes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card">
          <h3>Resumen financiero</h3>
          <p><b>Ingresos:</b> {{ finance.money(finance.totalIncomes()) }}</p>
          <p><b>Gastos:</b> {{ finance.money(finance.totalExpenses()) }}</p>
          <p><b>Saldo:</b> {{ finance.money(finance.balance()) }}</p>
          <p><b>Ahorro:</b> {{ finance.savingPercent() }}%</p>
        </div>

        <div class="card">
          <h3>Reportes disponibles</h3>
          <ul>
            <li>Reporte diario</li>
            <li>Reporte semanal</li>
            <li>Reporte mensual</li>
            <li>Reporte anual</li>
          </ul>
        </div>

        <div class="card">
          <h3>Vista gráfica</h3>
          <div style="height:170px;display:flex;align-items:flex-end;gap:10px">
            <div style="height:40%;flex:1;background:#93c5fd;border-radius:8px 8px 0 0"></div>
            <div style="height:80%;flex:1;background:#93c5fd;border-radius:8px 8px 0 0"></div>
            <div style="height:55%;flex:1;background:#93c5fd;border-radius:8px 8px 0 0"></div>
            <div style="height:70%;flex:1;background:#93c5fd;border-radius:8px 8px 0 0"></div>
          </div>
        </div>
      </div>
    </ion-content>
  `
})
export class ReportsPage {
  constructor(public finance: FinanceService) {}
}
