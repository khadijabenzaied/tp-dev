import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Medecin {
  id: number;
  nom: string;
  specialite: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class MedecinsService {
  private readonly STORAGE_KEY = 'medecins';
  private medecins: Medecin[] = [];
  medecins$ = new BehaviorSubject<Medecin[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      this.medecins = JSON.parse(stored);
    } else {
      // Default medecins
      this.medecins = [
        { id: 1, nom: 'Dr. Maher Salem', specialite: 'Cardiologie', email: 'maher@medecin.com', password: '1234' },
        { id: 2, nom: 'Dr. Rania Hach', specialite: 'Neurologie', email: 'rania@medecin.com', password: '1234' }
      ];
      this.saveToStorage();
    }
    this.medecins$.next([...this.medecins]);
  }

  private saveToStorage() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.medecins));
  }

  /** Obtenir tous les médecins */
  getAll(): Medecin[] {
    return [...this.medecins];
  }

  /** Observable liste médecins */
  list(): Observable<Medecin[]> {
    return this.medecins$.asObservable();
  }

  /** Ajouter un médecin */
  add(m: Medecin) {
    const newMed = { ...m, id: Date.now() };
    this.medecins.push(newMed);
    this.medecins$.next([...this.medecins]);
    this.saveToStorage();
  }

  /** Modifier un médecin */
  update(updated: Medecin) {
    this.medecins = this.medecins.map(m => m.id === updated.id ? updated : m);
    this.medecins$.next([...this.medecins]);
    this.saveToStorage();
  }

  /** Supprimer un médecin */
  delete(id: number) {
    this.medecins = this.medecins.filter(m => m.id !== id);
    this.medecins$.next([...this.medecins]);
    this.saveToStorage();
  }

  /** Rechercher médecin par nom ou spécialité */
  search(term: string): Medecin[] {
    const t = term.trim().toLowerCase();
    if (!t) return [...this.medecins];
    return this.medecins.filter(m =>
      m.nom.toLowerCase().includes(t) ||
      m.specialite.toLowerCase().includes(t)
    );
  }
}
