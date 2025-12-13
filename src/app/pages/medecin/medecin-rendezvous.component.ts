// src/app/pages/medecin/medecin-rendezvous.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppointmentsService, GlobalAppointment } from '../../services/appointments.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-medecin-rendezvous',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './medecin-rendezvous.component.html',
  styleUrls: ['./medecin-rendezvous.component.css']
})
export class MedecinRendezVousComponent implements OnInit {
  private appointmentsService = inject(AppointmentsService);
  private authService = inject(AuthService);

  rendezVous: GlobalAppointment[] = [];
  filteredRendezVous: GlobalAppointment[] = [];
  searchTerm = '';
  currentMedecinName = '';

  ngOnInit() {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.currentMedecinName = `${currentUser.nom} ${currentUser.prenom || ''}`.trim();
    }
    this.loadRendezVous();
  }

  loadRendezVous() {
    // Récupérer tous les rendez-vous et filtrer par médecin
    this.appointmentsService.getAppointments().subscribe({
      next: (allAppointments) => {
        this.rendezVous = allAppointments.filter(apt => apt.medecinName === this.currentMedecinName);
        this.filteredRendezVous = [...this.rendezVous];
      },
      error: (err) => console.error('Erreur chargement RDV:', err)
    });
  }

  applySearch() {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredRendezVous = [...this.rendezVous];
      return;
    }

    this.filteredRendezVous = this.rendezVous.filter((rdv: GlobalAppointment) =>
      rdv.patientName.toLowerCase().includes(term) ||
      rdv.date.toLowerCase().includes(term) ||
      rdv.status.toLowerCase().includes(term)
    );
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  formatFullDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'confirmed': return 'confirmed';
      case 'pending': return 'pending';
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      default: return 'pending';
    }
  }

  annulerRendezVous(id: number) {
    if (confirm('Annuler ce rendez-vous ?')) {
      this.appointmentsService.updateAppointment(id, { status: 'cancelled' });
      this.loadRendezVous();
    }
  }

  confirmerRendezVous(id: number) {
    if (confirm('Confirmer ce rendez-vous ?')) {
      this.appointmentsService.updateAppointment(id, { status: 'confirmed' });
      this.loadRendezVous();
    }
  }

  completerRendezVous(id: number) {
    if (confirm('Marquer ce rendez-vous comme terminé ?')) {
      this.appointmentsService.updateAppointment(id, { status: 'completed' });
      this.loadRendezVous();
    }
  }
}
