import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton, IonInput, IonItem, IonText } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonButton, IonInput, IonItem, IonText],
  template: `
    <ion-content>
      <div class="auth-wrap">
        <div class="auth-card">
          <div class="logo-circle">💰</div>
          <h1 class="big-title">Finanzas<br>Personales</h1>
          <p>Bienvenido de nuevo</p>

          <ion-item class="input-box">
            <ion-input [(ngModel)]="email" type="email" placeholder="Correo electrónico" (ionInput)="clear()"></ion-input>
          </ion-item>

          <ion-item class="input-box">
            <ion-input [(ngModel)]="password" type="password" placeholder="Contraseña" (ionInput)="clear()"></ion-input>
          </ion-item>

          <ion-button class="primary-btn" expand="block" (click)="login()">Iniciar Sesión</ion-button>

          <div *ngIf="message" class="message" [class.error]="!ok" [class.ok]="ok">{{ message }}</div>

          <p><a routerLink="/recuperar">¿Olvidaste tu contraseña?</a></p>
          <p>¿No tienes cuenta?</p>
          <p><a routerLink="/registro">Regístrate</a></p>
        </div>
      </div>
    </ion-content>
  `
})
export class LoginPage {
  email = '';
  password = '';
  message = '';
  ok = false;

  constructor(private auth: AuthService, private router: Router) {}

  clear() { this.message = ''; }

  login() {
    if (!this.email.trim() || !this.password.trim()) {
      this.ok = false;
      this.message = 'Debes ingresar correo y contraseña.';
      return;
    }

    const result = this.auth.login(this.email, this.password);
    this.ok = result.ok;
    this.message = result.message;

    if (result.ok) {
      setTimeout(() => this.router.navigateByUrl('/app/dashboard'), 300);
    }
  }
}
