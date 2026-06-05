import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent,
  IonItem, IonInput, IonButton, IonLabel
} from '@ionic/angular/standalone';
import { FinanceService } from '../services/finance.service';

@Component({
  standalone: true,
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonItem, IonInput, IonButton, IonLabel],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"><ion-menu-button></ion-menu-button></ion-buttons>
        <ion-title>Deudas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card">
          <h3>Nueva deuda</h3>
          <ion-item class="input-box"><ion-input [(ngModel)]="name" label="Nombre" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="total" type="number" label="Monto total" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="paid" type="number" label="Monto pagado" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="dueDate" type="date" label="Fecha vencimiento" labelPlacement="stacked"></ion-input></ion-item>
          <ion-button class="primary-btn" expand="block" (click)="save()">Guardar deuda</ion-button>
        </div>

        <div class="card list-card">
          <h3>Lista de deudas</h3>
          @for (item of finance.debts(); track item.id) {
            <ion-item>
              <ion-label>
                <h2>{{ item.name }}</h2>
                <p>Vence: {{ item.dueDate }}</p>
                <p>Total: {{ finance.money(item.total) }} | Pagado: {{ finance.money(item.paid) }}</p>
                <h3>Saldo: {{ finance.money(item.total - item.paid) }}</h3>
                <ion-button size="small" color="success" (click)="pay(item.id)">Abonar</ion-button>
                <ion-button size="small" color="danger" (click)="delete(item.id)">Eliminar</ion-button>
              </ion-label>
            </ion-item>
          } @empty {
            <p>No hay deudas registradas.</p>
          }
        </div>
      </div>
    </ion-content>
  `
})
export class DebtsPage {
  name = '';
  total = 0;
  paid = 0;
  dueDate = this.finance.today();

  constructor(public finance: FinanceService) {}

  save() {
    if (!this.name.trim() || Number(this.total) <= 0) return;
    this.finance.addDebt({ name: this.name, total: Number(this.total), paid: Number(this.paid), dueDate: this.dueDate });
    this.name = '';
    this.total = 0;
    this.paid = 0;
    this.dueDate = this.finance.today();
  }

  pay(id: string) {
    const value = Number(prompt('Valor del abono:', '0'));
    if (value > 0) this.finance.payDebt(id, value);
  }

  delete(id: string) {
    this.finance.delete('debts', id);
  }
}
