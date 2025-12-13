// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar.component';
import { FooterComponent } from './shared/footer.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']  // ⚠️ corrigé styleUrl -> styleUrls
})
export class AppComponent {}
