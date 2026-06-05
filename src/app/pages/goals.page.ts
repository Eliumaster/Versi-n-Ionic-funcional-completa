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
        <ion-title>Metas de ahorro</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card">
          <h3>Nueva meta</h3>
          <ion-item class="input-box"><ion-input [(ngModel)]="name" label="Nombre de la meta" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="target" type="number" label="Monto objetivo" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="current" type="number" label="Monto actual" labelPlacement="stacked"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="dueDate" type="date" label="Fecha límite" labelPlacement="stacked"></ion-input></ion-item>
          <ion-button class="primary-btn" expand="block" (click)="save()">Guardar meta</ion-button>
        </div>

        <div class="card list-card">
          <h3>Mis metas</h3>
          @for (item of finance.goals(); track item.id) {
            <ion-item>
              <ion-label>
                <h2>{{ item.name }}</h2>
                <p>{{ finance.money(item.current) }} / {{ finance.money(item.target) }}</p>
                <div class="progress"><div [style.width.%]="progress(item)"></div></div>
                <p>{{ progress(item) }}%</p>
                <ion-button size="small" color="success" (click)="addSaving(item.id)">Agregar ahorro</ion-button>
                <ion-button size="small" color="danger" (click)="delete(item.id)">Eliminar</ion-button>
              </ion-label>
            </ion-item>
          } @empty {
            <p>No hay metas registradas.</p>
          }
        </div>
      </div>
    </ion-content>
  `
})
export class GoalsPage {
  name = '';
  target = 0;
  current = 0;
  dueDate = this.finance.today();

  constructor(public finance: FinanceService) {}

  save() {
    if (!this.name.trim() || Number(this.target) <= 0) return;
    this.finance.addGoal({ name: this.name, target: Number(this.target), current: Number(this.current), dueDate: this.dueDate });
    this.name = '';
    this.target = 0;
    this.current = 0;
    this.dueDate = this.finance.today();
  }

  progress(item: { current: number; target: number }): number {
    return item.target > 0 ? Math.min(100, Math.round((item.current / item.target) * 100)) : 0;
  }

  addSaving(id: string) {
    const value = Number(prompt('Valor a agregar:', '0'));
    if (value > 0) this.finance.addGoalSaving(id, value);
  }

  delete(id: string) {
    this.finance.delete('goals', id);
  }
}
