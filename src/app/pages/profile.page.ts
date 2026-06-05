import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonButton } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonButton],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"><ion-menu-button></ion-menu-button></ion-buttons>
        <ion-title>Perfil</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="mobile-shell">
        <div class="card center">
          <div style="font-size:60px">👤</div>
          <h2>{{ auth.getActiveUser()?.name }}</h2>
          <p>{{ auth.getActiveUser()?.email }}</p>
        </div>

        <div class="card">
          <p>Información personal</p>
          <p>Métodos de pago</p>
          <p>Notificaciones</p>
          <p>Seguridad</p>
        </div>

        <ion-button expand="block" color="danger" (click)="logout()">Cerrar sesión</ion-button>
      </div>
    </ion-content>
  `
})
export class ProfilePage {
  constructor(public auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
