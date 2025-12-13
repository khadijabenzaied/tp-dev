// src/app/pages/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      const user = this.authService.getCurrentUser();
      if (user) {
        switch (user.role) {
          case 'patient':
            this.router.navigate(['/patient']);
            break;
          case 'personnel':
            this.router.navigate(['/dashboard-personnel']);
            break;
          case 'medecin':
            this.router.navigate(['/medecin']);
            break;
          default:
            // Stay on home
            break;
        }
      }
    }
  }
}
