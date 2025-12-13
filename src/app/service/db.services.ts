import { Injectable } from '@angular/core';
import { PatientsService } from '../services/patients.service';
export interface Patient {
  nom: string;
  prenom: string;
  cin: string;
  age: number;
  sexe: string;
  adresse: string;
  email: string;
  telephone: string;
}

export interface Consultation {
  date: string;
  medecin: string;
  note: string;
}

export interface Appointment {
  date: string;
  heure: string;
  medecin: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private readonly PATIENT_KEY = 'patient_data';
  private readonly CONSULTATIONS_KEY = 'patient_consultations';
  private readonly APPOINTMENTS_KEY = 'patient_appointments';
  private readonly USER_KEY = 'currentUser';

  constructor(private patientsService: PatientsService) {}

  // Méthodes pour le patient
  savePatient(patient: Patient): void {
    localStorage.setItem(this.PATIENT_KEY, JSON.stringify(patient));
  }

  getPatient(): Patient | null {
    const data = localStorage.getItem(this.PATIENT_KEY);
    return data ? JSON.parse(data) : null;
  }

  updatePatient(updatedPatient: Patient): void {
    this.savePatient(updatedPatient);
  }

  // Méthodes pour les consultations
  getConsultations(): Consultation[] {
    const data = localStorage.getItem(this.CONSULTATIONS_KEY);
    return data ? JSON.parse(data) : [];
  }

  addConsultation(consultation: Consultation): void {
    const consultations = this.getConsultations();
    consultations.push(consultation);
    localStorage.setItem(this.CONSULTATIONS_KEY, JSON.stringify(consultations));
  }

  updateConsultation(index: number, consultation: Consultation): void {
    const consultations = this.getConsultations();
    if (index >= 0 && index < consultations.length) {
      consultations[index] = consultation;
      localStorage.setItem(this.CONSULTATIONS_KEY, JSON.stringify(consultations));
    }
  }

  deleteConsultation(index: number): void {
    const consultations = this.getConsultations();
    if (index >= 0 && index < consultations.length) {
      consultations.splice(index, 1);
      localStorage.setItem(this.CONSULTATIONS_KEY, JSON.stringify(consultations));
    }
  }

  // Méthodes pour les rendez-vous
  getAppointments(): Appointment[] {
    const data = localStorage.getItem(this.APPOINTMENTS_KEY);
    return data ? JSON.parse(data) : [];
  }

  addAppointment(appointment: Appointment): void {
    const appointments = this.getAppointments();
    appointments.push(appointment);
    localStorage.setItem(this.APPOINTMENTS_KEY, JSON.stringify(appointments));
  }

  updateAppointment(index: number, appointment: Appointment): void {
    const appointments = this.getAppointments();
    if (index >= 0 && index < appointments.length) {
      appointments[index] = appointment;
      localStorage.setItem(this.APPOINTMENTS_KEY, JSON.stringify(appointments));
    }
  }

  deleteAppointment(index: number): void {
    const appointments = this.getAppointments();
    if (index >= 0 && index < appointments.length) {
      appointments.splice(index, 1);
      localStorage.setItem(this.APPOINTMENTS_KEY, JSON.stringify(appointments));
    }
  }

  // Récupérer l'utilisateur connecté
  getCurrentUser(): any {
    const data = localStorage.getItem(this.USER_KEY);
    return data ? JSON.parse(data) : null;
  }

  logout() {
  localStorage.removeItem('currentUser');      // Si tu stockes un user connecté
  localStorage.removeItem('isLoggedIn');  // Si tu utilises un flag de connexion

  // OU pour tout vider :
  // localStorage.clear();
}

 
  // Initialiser les données après connexion
  initializePatientData(userData: any): void {
    // Si les données patient n'existent pas encore, les créer
    if (!this.getPatient()) {
      // Essayer de récupérer les données depuis PatientsService
      const allPatients = this.patientsService.all();
      const patientData = allPatients.find(p => p.email === userData.email);

      if (patientData) {
        // Utiliser les vraies données du patient
        const patient: Patient = {
          nom: patientData.nom,
          prenom: patientData.prenom || '',
          cin: patientData.cin || '',
          age: patientData.age || 0,
          sexe: patientData.sexe || '',
          adresse: patientData.adresse || '',
          email: patientData.email || '',
          telephone: patientData.phone || ''
        };
        this.savePatient(patient);
      } else {
        // Fallback vers les données par défaut si pas trouvé
        const defaultPatient: Patient = {
          nom: userData.nom || 'John',
          prenom: userData.prenom || 'Doe',
          cin: userData.cin || '14449687',
          age: userData.age || 30,
          sexe: userData.sexe || 'Féminin',
          adresse: userData.adresse || '123 rue Exemple',
          email: userData.email || 'john@example.com',
          telephone: userData.telephone || '123-456-789'
        };
        this.savePatient(defaultPatient);
      }
    }
  }
}