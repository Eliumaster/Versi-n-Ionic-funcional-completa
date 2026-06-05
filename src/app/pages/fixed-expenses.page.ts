import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent,
  IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonList, IonLabel
} from '@ionic/angular/standalone';
import { FinanceService } from '../services/finance.service';

@Component({
  standalone: true,
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonList, IonLabel],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"><ion-menu-button></ion-menu-button></ion-buttons>
        <ion-title>Gastos fijos</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card">
          <h3>Nuevo registro</h3>

          <ion-item class="input-box"><ion-input [(ngModel)]="description" label="Descripción" labelPlacement="stacked"></ion-input></ion-item>

          <ion-item class="input-box">
            <ion-select [(ngModel)]="category" label="Categoría" labelPlacement="stacked">
              <ion-select-option value="Arriendo">Arriendo</ion-select-option><ion-select-option value="Internet">Internet</ion-select-option><ion-select-option value="Servicios">Servicios</ion-select-option><ion-select-option value="Seguro">Seguro</ion-select-option><ion-select-option value="Suscripción">Suscripción</ion-select-option>
            </ion-select>
          </ion-item>

          <ion-item class="input-box"><ion-input [(ngModel)]="amount" type="number" label="Monto" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="date" type="date" label="Fecha" labelPlacement="stacked"></ion-input></ion-item>

          <ion-item class="input-box">
            <ion-select [(ngModel)]="frequency" label="Frecuencia" labelPlacement="stacked">
              <ion-select-option value="Mensual">Mensual</ion-select-option>
              <ion-select-option value="Semanal">Semanal</ion-select-option>
              <ion-select-option value="Anual">Anual</ion-select-option>
            </ion-select>
          </ion-item>
          <ion-item class="input-box">
            <ion-select [(ngModel)]="status" label="Estado" labelPlacement="stacked">
              <ion-select-option value="Pendiente">Pendiente</ion-select-option>
              <ion-select-option value="Pagado">Pagado</ion-select-option>
              <ion-select-option value="Vencido">Vencido</ion-select-option>
            </ion-select>
          </ion-item>


          <ion-button class="primary-btn" expand="block" (click)="save()">Guardar</ion-button>
        </div>

        <div class="card list-card">
          <h3>Lista</h3>
          @for (item of finance.fixedExpenses(); track item.id) {
            <ion-item>
              <ion-label>
                <h2>{{ item.description }}</h2>
                <p>{{ item.category }} | {{ item.date }}</p>
                <h3>{{ finance.money(item.amount) }}</h3>
                <p><b>Estado:</b> {{ item.status }}</p>
                <ion-button size="small" color="danger" (click)="delete(item.id)">Eliminar</ion-button>
                <ion-button size="small" color="success" (click)="pay(item.id)">Pagado</ion-button>
              </ion-label>
            </ion-item>
          } @empty {
            <p>No hay registros todavía.</p>
          }
        </div>
      </div>
    </ion-content>
  `
})
export class FixedExpensesPage {
  description = '';
  category = 'Arriendo';
  amount = 0;
  date = this.finance.today();
  frequency = 'Mensual';
  status: 'Pendiente' | 'Pagado' | 'Vencido' = 'Pendiente';

  constructor(public finance: FinanceService) {}

  save() {
    if (!this.description.trim() || Number(this.amount) <= 0) return;

    this.finance.addFixedExpense({
      description: this.description,
      category: this.category,
      amount: Number(this.amount),
      date: this.date,
      frequency: this.frequency,
      status: this.status
    });

    this.description = '';
    this.amount = 0;
    this.date = this.finance.today();
  }

  delete(id: string) {
    this.finance.delete('fixedExpenses', id);
  }


  pay(id: string) {
    this.finance.payFixedExpense(id);
  }

}
