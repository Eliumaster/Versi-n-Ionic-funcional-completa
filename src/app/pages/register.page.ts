import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton, IonInput, IonItem } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, IonButton, IonInput, IonItem],
  template: `
    <ion-content>
      <div class="auth-wrap">
        <div class="auth-card">
          <h1 class="big-title">Crear cuenta</h1>
          <p>Regístrate para comenzar.</p>

          <ion-item class="input-box"><ion-input [(ngModel)]="name" placeholder="Nombre completo" (ionInput)="clear()"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="email" type="email" placeholder="Correo electrónico" (ionInput)="clear()"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="password" type="password" placeholder="Contraseña" (ionInput)="clear()"></ion-input></ion-item>
          <ion-item class="input-box"><ion-input [(ngModel)]="confirm" type="password" placeholder="Confirmar contraseña" (ionInput)="clear()"></ion-input></ion-item>

          <ion-button class="primary-btn" expand="block" (click)="register()">Registrarme</ion-button>

          <div *ngIf="message" class="message" [class.error]="!ok" [class.ok]="ok">{{ message }}</div>

          <p>¿Ya tienes cuenta?</p>
          <p><a routerLink="/login">Inicia sesión</a></p>
        </div>
      </div>
    </ion-content>
  `
})
export class RegisterPage {
  name = '';
  email = '';
  password = '';
  confirm = '';
  message = '';
  ok = false;

  constructor(private auth: AuthService, private router: Router) {}

  clear() { this.message = ''; }

  register() {
    if (!this.name.trim() || !this.email.trim() || !this.password.trim() || !this.confirm.trim()) {
      this.ok = false;
      this.message = 'Todos los campos son obligatorios.';
      return;
    }

    if (this.password.length < 4) {
      this.ok = false;
      this.message = 'La contraseña debe tener mínimo 4 caracteres.';
      return;
    }

    if (this.password !== this.confirm) {
      this.ok = false;
      this.message = 'Las contraseñas no coinciden.';
      return;
    }

    const result = this.auth.register(this.name, this.email, this.password);
    this.ok = result.ok;
    this.message = result.message;

    if (result.ok) {
      setTimeout(() => this.router.navigateByUrl('/login'), 600);
    }
  }
}
