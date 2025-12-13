import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientsService, Patient } from '../../services/patients.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-gestion-patients',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './gestion-patients.component.html',
  styleUrls: ['./gestion-patients.component.css']
})
export class GestionPatientsComponent implements OnInit {
  private patientService = inject(PatientsService);
  private authService = inject(AuthService);

  patients: Patient[] = [];
  search = '';
  editing: Patient | null = null;
  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.patientService.list().subscribe(data => this.patients = data);
  }

  /** Liste filtrée selon la recherche */
  filtered(): Patient[] {
    return this.patientService.search(this.search);
  }

  /** Ouvrir modal ajout */
  openAdd() {
    this.editing = {
      id: 0,
      nom: '',
      prenom: '',
      cin: '',
      age: undefined,
      sexe: '',
      adresse: '',
      phone: '',
      email: '',
      password: ''
    };
    this.initForm(this.editing);
  }

  /** Modifier un patient */
  edit(p: Patient) {
    this.editing = { ...p };
    this.initForm(this.editing);
  }

  /** Initialisation formulaire réactif */
  private initForm(p: Patient) {
    this.form = this.fb.group({
      nom: [p.nom, Validators.required],
      prenom: [p.prenom],
      cin: [p.cin],
      age: [p.age],
      sexe: [p.sexe],
      adresse: [p.adresse],
      phone: [p.phone],
      email: [p.email, [Validators.required, Validators.email]],
      password: [p.password, [Validators.required, Validators.minLength(4)]]
    });
  }

  /** Sauvegarder ajout ou modification */
  save() {
    console.log('Form valid:', this.form.valid);
    console.log('Form errors:', this.form.errors);
    console.log('Form value:', this.form.value);

    if (!this.editing || this.form.invalid) {
      console.log('Form invalid or no editing object');
      return;
    }

    const data: Patient = { ...this.editing, ...this.form.value };
    console.log('Final patient data:', data);

    if (this.editing.id === 0) {
      console.log('Adding new patient to PatientsService');
      this.patientService.add(data);

      // Validation des données avant création du compte
      if (!data.email || !data.password || !data.nom) {
        console.error('Données manquantes pour créer le compte utilisateur:', { email: data.email, password: !!data.password, nom: data.nom });
        return;
      }

      // Créer un compte utilisateur pour le patient
      const user = {
        email: data.email.trim(),
        password: data.password,
        role: 'patient' as const,
        nom: data.nom.trim(),
        prenom: (data.prenom || '').trim(),
        dateNaissance: '' // Peut être ajouté plus tard
      };
      console.log('User object to register:', user);

      const result = this.authService.register(user);
      console.log('Registration result:', result);

      if (result) {
        console.log('Patient successfully registered and can now login');
      } else {
        console.log('Registration failed - user might already exist');
      }
    } else {
      this.patientService.update(data);
      // TODO: update user if needed
    }

    this.editing = null;
  }

  /** Fermer modal */
  close() {
    this.editing = null;
  }

  /** Supprimer un patient */
  deletePatient(id: number) {
    this.patientService.delete(id);
  }
}