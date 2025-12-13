import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { PatientService, Patient, Consultation, Appointment } from '../service/db.services';
import { MedecinsService, Medecin } from '../services/medecins.service';
import { AppointmentsService, GlobalAppointment } from '../services/appointments.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css']
})
export class PatientComponent implements OnInit {

  // Infos patient
  patient: Patient = {
    nom: '',
    prenom: '',
    cin: '',
    age: 0,
    sexe: '',
    adresse: '',
    email: '',
    telephone: ''
  };
  
  isEditing: boolean = false;
  originalPatient: Patient = { ...this.patient };

  consultations: Consultation[] = [];
  appointments: Appointment[] = [];
  searchQuery: string = '';

  medecins: Medecin[] = [];

  // Pour les modales
  showAppointmentForm = false;
  editAppointmentIndex: number | null = null;
  appointmentForm: Appointment = { date: '', heure: '', medecin: '' };

  constructor(
    private patientService: PatientService,
    private router: Router,
    private medecinsService: MedecinsService,
    private appointmentsService: AppointmentsService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadData();
    // Subscribe to medecins updates
    this.medecinsService.medecins$.subscribe(medecins => {
      this.medecins = medecins;
    });
  }

  loadData() {
    // Charger les données patient depuis localStorage
    const storedPatient = this.patientService.getPatient();
    if (storedPatient) {
      this.patient = { ...storedPatient };
      this.originalPatient = { ...storedPatient };
    } else {
      // Si aucune donnée n'existe, initialiser avec les données par défaut
      const currentUser = this.patientService.getCurrentUser();
      if (currentUser) {
        this.patientService.initializePatientData(currentUser);
        const newPatient = this.patientService.getPatient();
        if (newPatient) {
          this.patient = { ...newPatient };
          this.originalPatient = { ...newPatient };
        }
      }
    }

    this.consultations = this.patientService.getConsultations();
    this.appointments = this.patientService.getAppointments();
    this.medecins = this.medecinsService.getAll();
  }

  logout() {
  
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  
  //
  this.router.navigate(['/home']); 
  
}
  // Méthodes pour modifier les informations personnelles
  toggleEdit() {
    if (this.isEditing) {
      // Annuler les modifications
      this.patient = { ...this.originalPatient };
    }
    this.isEditing = !this.isEditing;
  }

  savePatientInfo() {
    // Valider les données
    if (this.validatePatientData()) {
      this.patientService.updatePatient(this.patient);
      this.originalPatient = { ...this.patient };
      this.isEditing = false;
      alert('Informations mises à jour avec succès!');
    }
  }

  cancelEdit() {
    this.patient = { ...this.originalPatient };
    this.isEditing = false;
  }

  validatePatientData(): boolean {
    // Validation basique
    if (!this.patient.nom || !this.patient.prenom || !this.patient.cin) {
      alert('Nom, prénom et CIN sont obligatoires');
      return false;
    }
    
    if (this.patient.age < 0 || this.patient.age > 150) {
      alert('Âge invalide');
      return false;
    }
    
    if (this.patient.email && !this.isValidEmail(this.patient.email)) {
      alert('Email invalide');
      return false;
    }
    
    return true;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ------------------- RENDEZ-VOUS -------------------
  openAppointmentForm(index?: number) {
    if (index !== undefined) {
      this.editAppointmentIndex = index;
      this.appointmentForm = { ...this.appointments[index] };
    } else {
      this.editAppointmentIndex = null;
      this.appointmentForm = { date: '', heure: '', medecin: '' };
    }
    this.showAppointmentForm = true;
  }

  saveAppointment() {
    const currentUser = this.authService.getCurrentUser();
    const selectedMedecin = this.medecins.find(m => m.nom === this.appointmentForm.medecin);

    if (!currentUser || !selectedMedecin) {
      alert('Erreur: Impossible de créer le rendez-vous. Utilisateur ou médecin non trouvé.');
      return;
    }

    const globalAppointment: Omit<GlobalAppointment, 'id' | 'createdAt'> = {
      patientName: `${currentUser.nom} ${currentUser.prenom || ''}`.trim(),
      patientEmail: currentUser.email,
      medecinName: selectedMedecin.nom,
      date: this.appointmentForm.date,
      heure: this.appointmentForm.heure,
      status: 'pending',
      notes: `Rendez-vous pris par ${currentUser.nom}`
    };

    // Ajouter au service global
    this.appointmentsService.addAppointment(globalAppointment);

    // Garder aussi une copie locale pour l'affichage du patient
    if (this.editAppointmentIndex !== null) {
      this.patientService.updateAppointment(this.editAppointmentIndex, this.appointmentForm);
    } else {
      this.patientService.addAppointment(this.appointmentForm);
    }

    this.showAppointmentForm = false;
    this.loadData();
  }

  deleteAppointment(index: number) {
    if (confirm('Voulez-vous vraiment supprimer ce rendez-vous ?')) {
      this.patientService.deleteAppointment(index);
      this.loadData();
    }
  }

  searchConsultations() {
    if (!this.searchQuery) {
      this.loadData();
      return;
    }
    this.consultations = this.consultations.filter(c =>
      c.date.includes(this.searchQuery) ||
      c.medecin.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      c.note.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
}