// src/app/dashboard/dashboard.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import type { ChartData } from 'chart.js';
import { RouterModule } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';
import { NavbarComponent } from '../shared/navbar.component';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ CommonModule,NgChartsModule,NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  totalPatients = 120;
  totalDoctors = 18;
  todayAppointments = 14;
  consultationsThisMonth = 85;

  // Labels pour les graphiques
  specialtyChartLabels = ['Cardiologie', 'Dermatologie', 'Pédiatrie', 'Gynécologie'];
  bloodChartLabels = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  monthlyChartLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

  // Données formatées pour les graphiques
  specialtyChartData: ChartData<'pie', number[], string> = {
    labels: this.specialtyChartLabels,
    datasets: [{ data: [30, 20, 40, 10] }]
  };

  bloodChartData: ChartData<'doughnut', number[], string> = {
    labels: this.bloodChartLabels,
    datasets: [{ data: [25, 5, 20, 4, 30, 6, 8, 2] }]
  };

  monthlyChartData: ChartData<'line', number[], string> = {
    labels: this.monthlyChartLabels,
    datasets: [
      {
        data: [50, 60, 55, 70, 65, 80, 75, 90, 85, 100, 95, 110],
        label: 'Consultations',
        fill: true,
        tension: 0.4
      }
    ]
  };
}
