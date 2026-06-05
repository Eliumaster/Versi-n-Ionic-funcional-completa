import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonMenu, IonHeader,
  IonToolbar, IonTitle, IonContent, IonList, IonItem, IonMenuButton,
  IonRouterOutlet, IonButtons, IonSplitPane
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  homeOutline, barChartOutline, analyticsOutline, flagOutline, personOutline,
  cashOutline, trendingDownOutline, calendarOutline, cardOutline, settingsOutline,
  logOutOutline, menuOutline
} from 'ionicons/icons';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [
    RouterLink, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonMenu, IonHeader,
    IonToolbar, IonTitle, IonContent, IonList, IonItem, IonMenuButton, IonRouterOutlet,
    IonButtons, IonSplitPane
  ],
  template: `
    <ion-menu contentId="main-content">
      <ion-header>
        <ion-toolbar color="primary">
          <ion-title>Menú</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content>
        <div style="padding:16px">
          <strong>{{ auth.getActiveUser()?.name }}</strong><br>
          <small>{{ auth.getActiveUser()?.email }}</small>
        </div>
        <ion-list>
          <ion-item button routerLink="/app/ingresos"><ion-icon name="cash-outline" slot="start"></ion-icon>Ingresos</ion-item>
          <ion-item button routerLink="/app/gastos"><ion-icon name="trending-down-outline" slot="start"></ion-icon>Gastos</ion-item>
          <ion-item button routerLink="/app/gastos-fijos"><ion-icon name="calendar-outline" slot="start"></ion-icon>Gastos fijos</ion-item>
          <ion-item button routerLink="/app/deudas"><ion-icon name="card-outline" slot="start"></ion-icon>Deudas</ion-item>
          <ion-item button routerLink="/app/metas"><ion-icon name="flag-outline" slot="start"></ion-icon>Metas de ahorro</ion-item>
          <ion-item button routerLink="/app/reportes"><ion-icon name="bar-chart-outline" slot="start"></ion-icon>Reportes</ion-item>
          <ion-item button routerLink="/app/analisis"><ion-icon name="analytics-outline" slot="start"></ion-icon>Análisis financiero</ion-item>
          <ion-item button routerLink="/app/configuracion"><ion-icon name="settings-outline" slot="start"></ion-icon>Configuración</ion-item>
          <ion-item button color="danger" (click)="logout()"><ion-icon name="log-out-outline" slot="start"></ion-icon>Cerrar sesión</ion-item>
        </ion-list>
      </ion-content>
    </ion-menu>

    <ion-tabs>
      <ion-router-outlet id="main-content"></ion-router-outlet>
      <ion-tab-bar slot="bottom" class="bottom-tabs">
        <ion-tab-button tab="dashboard" routerLink="/app/dashboard"><ion-icon name="home-outline"></ion-icon><ion-label>Inicio</ion-label></ion-tab-button>
        <ion-tab-button tab="reportes" routerLink="/app/reportes"><ion-icon name="bar-chart-outline"></ion-icon><ion-label>Reportes</ion-label></ion-tab-button>
        <ion-tab-button tab="analisis" routerLink="/app/analisis"><ion-icon name="analytics-outline"></ion-icon><ion-label>Análisis</ion-label></ion-tab-button>
        <ion-tab-button tab="metas" routerLink="/app/metas"><ion-icon name="flag-outline"></ion-icon><ion-label>Metas</ion-label></ion-tab-button>
        <ion-tab-button tab="perfil" routerLink="/app/perfil"><ion-icon name="person-outline"></ion-icon><ion-label>Perfil</ion-label></ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `
})
export class TabsPage {
  constructor(public auth: AuthService, private router: Router) {
    addIcons({
      homeOutline, barChartOutline, analyticsOutline, flagOutline, personOutline,
      cashOutline, trendingDownOutline, calendarOutline, cardOutline, settingsOutline,
      logOutOutline, menuOutline
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
