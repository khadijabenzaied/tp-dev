import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface GlobalConsultation {
  id: number;
  patientId?: number;
  patientName: string;
  patientEmail?: string;
  medecinId?: number;
  medecinName: string;
  date: string;
  notes: string;
  diagnostic?: string;
  traitement?: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConsultationsService {
  private readonly CONSULTATIONS_KEY = 'global_consultations';
  private consultations: GlobalConsultation[] = [];
  private consultations$ = new BehaviorSubject<GlobalConsultation[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const stored = localStorage.getItem(this.CONSULTATIONS_KEY);
    if (stored) {
      this.consultations = JSON.parse(stored);
    } else {
      // Quelques consultations par défaut pour les tests
      this.consultations = [
        {
          id: 1,
          patientName: 'Ben Ahmed',
          patientEmail: 'patient@test.com',
          medecinName: 'Dr. Ali Mohamed',
          date: '2025-12-10',
          notes: 'Consultation initiale - Patient se plaint de douleurs thoraciques',
          diagnostic: 'Angine de poitrine',
          traitement: 'Prescription de bêtabloquants et aspirine',
          status: 'completed',
          createdAt: '2025-12-10T09:00:00.000Z',
          updatedAt: '2025-12-10T10:30:00.000Z'
        }
      ];
      this.saveToStorage();
    }
    this.consultations$.next([...this.consultations]);
  }

  private saveToStorage() {
    localStorage.setItem(this.CONSULTATIONS_KEY, JSON.stringify(this.consultations));
  }

  // Observable pour les mises à jour en temps réel
  getConsultations(): Observable<GlobalConsultation[]> {
    return this.consultations$.asObservable();
  }

  // Récupérer toutes les consultations
  getAllConsultations(): GlobalConsultation[] {
    return [...this.consultations];
  }

  // Récupérer les consultations d'un médecin spécifique
  getConsultationsByMedecin(medecinName: string): GlobalConsultation[] {
    return this.consultations.filter(cons => cons.medecinName === medecinName);
  }

  // Récupérer les consultations d'un patient spécifique
  getConsultationsByPatient(patientEmail: string): GlobalConsultation[] {
    return this.consultations.filter(cons => cons.patientEmail === patientEmail);
  }

  // Ajouter une nouvelle consultation
  addConsultation(consultation: Omit<GlobalConsultation, 'id' | 'createdAt' | 'updatedAt'>): void {
    const now = new Date().toISOString();
    const newConsultation: GlobalConsultation = {
      ...consultation,
      id: Date.now(),
      createdAt: now,
      updatedAt: now
    };
    this.consultations.push(newConsultation);
    this.consultations$.next([...this.consultations]);
    this.saveToStorage();
  }

  // Mettre à jour une consultation
  updateConsultation(id: number, updates: Partial<GlobalConsultation>): void {
    this.consultations = this.consultations.map(cons =>
      cons.id === id ? { ...cons, ...updates, updatedAt: new Date().toISOString() } : cons
    );
    this.consultations$.next([...this.consultations]);
    this.saveToStorage();
  }

  // Supprimer une consultation
  deleteConsultation(id: number): void {
    this.consultations = this.consultations.filter(cons => cons.id !== id);
    this.consultations$.next([...this.consultations]);
    this.saveToStorage();
  }

  // Rechercher des consultations
  searchConsultations(term: string): GlobalConsultation[] {
    const t = term.toLowerCase();
    return this.consultations.filter(cons =>
      cons.patientName.toLowerCase().includes(t) ||
      cons.medecinName.toLowerCase().includes(t) ||
      cons.patientEmail?.toLowerCase().includes(t) ||
      cons.diagnostic?.toLowerCase().includes(t) ||
      cons.notes.toLowerCase().includes(t)
    );
  }
}