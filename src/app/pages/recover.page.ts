import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonInput, IonItem } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonButton, IonInput, IonItem],
  template: `
    <ion-content>
      <div class="auth-wrap">
        <div class="auth-card">
          <h1 class="big-title">Recuperar contraseña</h1>
          <p>Ingresa el correo registrado y una nueva contraseña.</p>

          <ion-item class="input-box"><ion-input [(ngModel)]="email" type="email" placeholder="Correo electrónico" (ionInput)="clear()"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="newPassword" type="password" placeholder="Nueva contraseña" (ionInput)="clear()"></ion-input></ion-item>

          <ion-button class="primary-btn" expand="block" (click)="recover()">Cambiar contraseña</ion-button>

          <div *ngIf="message" class="message" [class.error]="!ok" [class.ok]="ok">{{ message }}</div>

          <p><a routerLink="/login">Volver al login</a></p>
        </div>
      </div>
    </ion-content>
  `
})
export class RecoverPage {
  email = '';
  newPassword = '';
  message = '';
  ok = false;

  constructor(private auth: AuthService) {}

  clear() { this.message = ''; }

  recover() {
    if (!this.email.trim() || !this.newPassword.trim()) {
      this.ok = false;
      this.message = 'Debes completar correo y nueva contraseña.';
      return;
    }

    if (this.newPassword.length < 4) {
      this.ok = false;
      this.message = 'La contraseña debe tener mínimo 4 caracteres.';
      return;
    }

    const result = this.auth.resetPassword(this.email, this.newPassword);
    this.ok = result.ok;
    this.message = result.message;
  }
}
