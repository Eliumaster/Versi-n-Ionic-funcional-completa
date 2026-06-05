import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonItem, IonList } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonItem, IonList],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"><ion-menu-button></ion-menu-button></ion-buttons>
        <ion-title>Configuración</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card">
          <ion-list>
            <ion-item>Categorías</ion-item>
            <ion-item>Métodos de pago</ion-item>
            <ion-item>Presupuesto</ion-item>
            <ion-item>Notificaciones</ion-item>
            <ion-item>Seguridad</ion-item>
            <ion-item>Acerca de</ion-item>
          </ion-list>
        </div>
      </div>
    </ion-content>
  `
})
export class SettingsPage {}
