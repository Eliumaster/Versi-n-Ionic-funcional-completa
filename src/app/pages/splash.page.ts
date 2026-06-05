import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  imports: [IonContent, IonButton],
  template: `
    <ion-content>
      <div class="auth-wrap">
        <div class="auth-card">
          <div class="logo-circle">💰</div>
          <h1 class="big-title">Finanzas<br>Personales</h1>
          <p>Logo de la app</p>
          <ion-button class="primary-btn" expand="block" routerLink="/onboarding">Comenzar</ion-button>
        </div>
      </div>
    </ion-content>
  `
})
export class SplashPage {
  constructor(private router: Router) {
    setTimeout(() => this.router.navigateByUrl('/onboarding'), 1200);
  }
}
