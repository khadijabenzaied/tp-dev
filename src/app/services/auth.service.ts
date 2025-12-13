// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';

export type Role = 'personnel' | 'medecin' | 'patient';

export interface User {
  id: number;
  email: string;
  password: string;
  role: Role;
  nom?: string;
  prenom?: string;
  specialite?: string;
  dateNaissance?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly USERS_KEY = 'users';
  private users: User[] = [];

  private blockedEmails: Record<string, number> = {};

  constructor() {
    this.loadUsersFromStorage();
  }

  private loadUsersFromStorage() {
    const stored = localStorage.getItem(this.USERS_KEY);
    if (stored) {
      this.users = JSON.parse(stored);
    } else {
      // Utilisateurs par défaut
      this.users = [
        { id: 1, email: 'personnel@test.com', password: '1234', role: 'personnel', nom: 'Admin', prenom: 'System' },
        { id: 2, email: 'medecin@test.com', password: '1234', role: 'medecin', nom: 'Dr. Ali', prenom: 'Mohamed', specialite: 'Cardiologie' },
        { id: 3, email: 'patient@test.com', password: '1234', role: 'patient', nom: 'Ben', prenom: 'Ahmed', dateNaissance: '1990-01-01' }
      ];
      this.saveUsersToStorage();
    }
  }

  private saveUsersToStorage() {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(this.users));
    console.log('Users saved to localStorage:', this.users);
  }

  /** Force reload users from localStorage */
  reloadUsers() {
    console.log('Reloading users from localStorage');
    this.loadUsersFromStorage();
  }

  /** Get all users (for debugging) */
  getAllUsers() {
    return [...this.users];
  }

  /** Debug method to check localStorage */
  debugUsers() {
    console.log('Current users in memory:', this.users);
    console.log('Users in localStorage:', localStorage.getItem(this.USERS_KEY));
    const stored = localStorage.getItem(this.USERS_KEY);
    if (stored) {
      console.log('Parsed users from localStorage:', JSON.parse(stored));
    }
  }

  login(email: string, password: string): User | null {
    console.log('Tentative de connexion:', email, 'Utilisateurs disponibles:', this.users.length);
    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      console.log('Utilisateur non trouvé:', email);
      return null;
    }

    if (this.blockedEmails[email] && this.blockedEmails[email] >= 3) return null;

    if (user.password === password) {
      console.log('Connexion réussie pour:', email);
      this.blockedEmails[email] = 0;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    } else {
      console.log('Mot de passe incorrect pour:', email);
      this.blockedEmails[email] = (this.blockedEmails[email] || 0) + 1;
      return null;
    }
  }

  register(newUser: Omit<User, 'id'>): User | null {
    if (this.users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase())) {
      console.log('Utilisateur déjà existant:', newUser.email);
      return null;
    }
    const user: User = { ...newUser, id: Date.now() };
    this.users.push(user);
    this.saveUsersToStorage();
    console.log('Nouvel utilisateur enregistré:', user);
    return user;
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  hasRole(role: Role): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
  }
}