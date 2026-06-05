import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  imports: [RouterLink, IonContent, IonButton],
  template: `
    <ion-content>
      <div class="auth-wrap">
        <div class="auth-card">
          <div class="logo-circle">📊</div>
          <h1 class="big-title">Controla tus finanzas</h1>
          <p>Administra ingresos, gastos, deudas y ahorra mejor.</p>
          <ion-button class="primary-btn" expand="block" routerLink="/login">Siguiente</ion-button>
        </div>
      </div>
    </ion-content>
  `
})
export class OnboardingPage {}
