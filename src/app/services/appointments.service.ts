import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface GlobalAppointment {
  id: number;
  patientId?: number;
  patientName: string;
  patientEmail?: string;
  medecinId?: number;
  medecinName: string;
  date: string;
  heure: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentsService {
  private readonly APPOINTMENTS_KEY = 'global_appointments';
  private appointments: GlobalAppointment[] = [];
  private appointments$ = new BehaviorSubject<GlobalAppointment[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const stored = localStorage.getItem(this.APPOINTMENTS_KEY);
    if (stored) {
      this.appointments = JSON.parse(stored);
    } else {
      // Quelques rendez-vous par défaut pour les tests
      this.appointments = [
        {
          id: 1,
          patientName: 'Ben Ahmed',
          patientEmail: 'patient@test.com',
          medecinName: 'Dr. Ali Mohamed',
          date: '2025-12-15',
          heure: '10:00',
          status: 'confirmed',
          notes: 'Consultation cardiologie',
          createdAt: new Date().toISOString()
        }
      ];
      this.saveToStorage();
    }
    this.appointments$.next([...this.appointments]);
  }

  private saveToStorage() {
    localStorage.setItem(this.APPOINTMENTS_KEY, JSON.stringify(this.appointments));
  }

  // Observable pour les mises à jour en temps réel
  getAppointments(): Observable<GlobalAppointment[]> {
    return this.appointments$.asObservable();
  }

  // Récupérer tous les rendez-vous
  getAllAppointments(): GlobalAppointment[] {
    return [...this.appointments];
  }

  // Récupérer les rendez-vous d'un médecin spécifique
  getAppointmentsByMedecin(medecinName: string): GlobalAppointment[] {
    return this.appointments.filter(apt => apt.medecinName === medecinName);
  }

  // Récupérer les rendez-vous d'un patient spécifique
  getAppointmentsByPatient(patientEmail: string): GlobalAppointment[] {
    return this.appointments.filter(apt => apt.patientEmail === patientEmail);
  }

  // Ajouter un nouveau rendez-vous
  addAppointment(appointment: Omit<GlobalAppointment, 'id' | 'createdAt'>): void {
    const newAppointment: GlobalAppointment = {
      ...appointment,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    this.appointments.push(newAppointment);
    this.appointments$.next([...this.appointments]);
    this.saveToStorage();
  }

  // Mettre à jour un rendez-vous
  updateAppointment(id: number, updates: Partial<GlobalAppointment>): void {
    this.appointments = this.appointments.map(apt =>
      apt.id === id ? { ...apt, ...updates } : apt
    );
    this.appointments$.next([...this.appointments]);
    this.saveToStorage();
  }

  // Supprimer un rendez-vous
  deleteAppointment(id: number): void {
    this.appointments = this.appointments.filter(apt => apt.id !== id);
    this.appointments$.next([...this.appointments]);
    this.saveToStorage();
  }

  // Rechercher des rendez-vous
  searchAppointments(term: string): GlobalAppointment[] {
    const t = term.toLowerCase();
    return this.appointments.filter(apt =>
      apt.patientName.toLowerCase().includes(t) ||
      apt.medecinName.toLowerCase().includes(t) ||
      apt.patientEmail?.toLowerCase().includes(t) ||
      apt.date.includes(t)
    );
  }
}