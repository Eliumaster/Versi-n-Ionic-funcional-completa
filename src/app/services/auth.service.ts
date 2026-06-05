import { Injectable } from '@angular/core';
import { User } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usersKey = 'fp_users';
  private activeKey = 'fp_active_user';

  private read<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  }

  private write<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  getUsers(): User[] {
    return this.read<User[]>(this.usersKey, []);
  }

  getActiveUser(): User | null {
    return this.read<User | null>(this.activeKey, null);
  }

  register(name: string, email: string, password: string): { ok: boolean; message: string } {
    const cleanEmail = email.trim().toLowerCase();
    const users = this.getUsers();

    if (users.some(u => u.email === cleanEmail)) {
      return { ok: false, message: 'Este correo ya está registrado.' };
    }

    const user: User = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: name.trim(),
      email: cleanEmail,
      password
    };

    users.push(user);
    this.write(this.usersKey, users);

    return { ok: true, message: 'Usuario registrado correctamente.' };
  }

  login(email: string, password: string): { ok: boolean; message: string } {
    const cleanEmail = email.trim().toLowerCase();
    const user = this.getUsers().find(u => u.email === cleanEmail && u.password === password);

    if (!user) {
      return { ok: false, message: 'Correo o contraseña incorrectos.' };
    }

    this.write(this.activeKey, user);
    return { ok: true, message: 'Inicio de sesión correcto.' };
  }

  resetPassword(email: string, newPassword: string): { ok: boolean; message: string } {
    const cleanEmail = email.trim().toLowerCase();
    const users = this.getUsers();
    const user = users.find(u => u.email === cleanEmail);

    if (!user) {
      return { ok: false, message: 'No existe una cuenta con ese correo.' };
    }

    user.password = newPassword;
    this.write(this.usersKey, users);
    return { ok: true, message: 'Contraseña actualizada correctamente.' };
  }

  logout(): void {
    localStorage.removeItem(this.activeKey);
  }

  isLoggedIn(): boolean {
    return !!this.getActiveUser();
  }
}
