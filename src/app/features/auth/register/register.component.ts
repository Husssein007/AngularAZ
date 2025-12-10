import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="glass-card p-8 w-full max-w-md">
        <h1 class="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Créer un compte
        </h1>
        
        <form (ngSubmit)="onSubmit()" class="space-y-6">
          <div>
            <label class="block text-sm font-medium mb-2">Nom d'utilisateur</label>
            <input 
              type="text" 
              [(ngModel)]="username" 
              name="username"
              required
              class="w-full px-4 py-2 bg-dark-lighter border border-white border-opacity-10 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Email</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email"
              required
              class="w-full px-4 py-2 bg-dark-lighter border border-white border-opacity-10 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Mot de passe</label>
            <input 
              type="password" 
              [(ngModel)]="password" 
              name="password"
              required
              class="w-full px-4 py-2 bg-dark-lighter border border-white border-opacity-10 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          @if (error) {
            <div class="text-red-500 text-sm">{{ error }}</div>
          }

          <button type="submit" class="btn-primary w-full">
            S'inscrire
          </button>
        </form>

        <p class="text-center mt-6 text-sm">
          Déjà un compte ? 
          <a routerLink="/login" class="text-primary hover:text-primary-dark">Se connecter</a>
        </p>
      </div>
    </div>
  `
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.error = '';
    this.authService.register({ 
      username: this.username, 
      email: this.email, 
      password: this.password 
    }).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => this.error = 'Erreur lors de l\'inscription'
    });
  }
}
