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
        <ion-title>Análisis financiero</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card center">
          <h3>Salud financiera</h3>
          <div style="width:160px;height:160px;border-radius:50%;border:18px solid #dcfce7;margin:auto;display:grid;place-items:center;color:#079455;font-size:34px;font-weight:900">
            {{ finance.savingPercent() }}%
          </div>
          <p>Ahorro actual</p>
        </div>

        <div class="card">
          <h3>Recomendación de ahorro</h3>
          <p>Porcentaje recomendado: <b>20%</b></p>
          <p>Monto recomendado: <b>{{ finance.money(finance.recommendedSavingAmount()) }}</b></p>
        </div>

        <div class="card">
          <h3>Qué debes optimizar</h3>
          <p><b>Mayor gasto:</b> {{ finance.mainExpenseCategory() }}</p>
          <p>{{ finance.recommendation() }}</p>
        </div>
      </div>
    </ion-content>
  `
})
export class AnalysisPage {
  constructor(public finance: FinanceService) {}
}
