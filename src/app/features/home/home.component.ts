import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen sports-bg-overlay">
      <!-- Header -->
      <header class="glass-card-sports mx-4 mt-4 p-4 backdrop-blur-xl">
        <div class="container mx-auto flex justify-between items-center">
          <h1
            class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            🏀 ArenaZone
          </h1>

          <nav class="flex items-center gap-6">
            <a
              routerLink="/matches"
              class="hover:text-primary transition-all hover:scale-110"
              >Matchs</a
            >
            <a
              routerLink="/teams"
              class="hover:text-primary transition-all hover:scale-110"
              >Équipes</a
            >
            <a
              routerLink="/players"
              class="hover:text-primary transition-all hover:scale-110"
              >Joueurs</a
            >
            <a
              routerLink="/highlights"
              class="hover:text-primary transition-all hover:scale-110"
              >Highlights</a
            >
            <a
              routerLink="/news"
              class="hover:text-primary transition-all hover:scale-110"
              >News</a
            >

            @if (authService.isAuthenticated()) {
            <span class="text-sm">{{
              authService.currentUser()?.username
            }}</span>
            <button
              (click)="authService.logout()"
              class="btn-primary text-sm py-1 px-4"
            >
              Déconnexion
            </button>
            } @else {
            <a routerLink="/login" class="btn-primary text-sm py-1 px-4"
              >Connexion</a
            >
            }
          </nav>
        </div>
      </header>

      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-20 text-center relative z-10">
        <div class="float-animation">
          <h2 class="text-6xl font-bold mb-6 drop-shadow-2xl">
            Votre plateforme
            <span
              class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            >
              Sport-Tech
            </span>
          </h2>
        </div>
        <p class="text-2xl text-gray-200 mb-10 drop-shadow-lg">
          Suivez la NBA et la Premier League en temps réel
        </p>
        <div class="flex gap-4 justify-center flex-wrap">
          <a
            routerLink="/highlights"
            class="btn-primary text-lg px-8 py-3 shadow-2xl hover:shadow-primary/50 transition-all"
          >
            🎬 Voir les highlights
          </a>
          @if (!authService.isAuthenticated()) {
          <a
            routerLink="/register"
            class="btn-secondary text-lg px-8 py-3 shadow-2xl hover:shadow-secondary/50 transition-all"
          >
            🚀 Créer un compte
          </a>
          }
        </div>
      </section>

      <!-- Features Grid -->
      <section class="container mx-auto px-4 py-16 relative z-10">
        <h2 class="text-3xl font-bold text-center mb-12">
          <span
            class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            Explorez ArenaZone
          </span>
        </h2>
        <div class="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          <a
            routerLink="/matches"
            class="glass-card-sports p-6 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all cursor-pointer group"
          >
            <div
              class="text-5xl mb-4 group-hover:scale-110 transition-transform"
            >
              🏆
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Matchs</h3>
            <p class="text-gray-300">Scores en direct</p>
          </a>

          <a
            routerLink="/teams"
            class="glass-card-sports p-6 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all cursor-pointer group"
          >
            <div
              class="text-5xl mb-4 group-hover:scale-110 transition-transform"
            >
              🏀
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Équipes</h3>
            <p class="text-gray-300">NBA & Football</p>
          </a>

          <a
            routerLink="/players"
            class="glass-card-sports p-6 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all cursor-pointer group"
          >
            <div
              class="text-5xl mb-4 group-hover:scale-110 transition-transform"
            >
              👤
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Joueurs</h3>
            <p class="text-gray-300">Fiches joueurs</p>
          </a>

          <a
            routerLink="/highlights"
            class="glass-card-sports p-6 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all cursor-pointer group"
          >
            <div
              class="text-5xl mb-4 group-hover:scale-110 transition-transform"
            >
              🎬
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Highlights</h3>
            <p class="text-gray-300">Meilleurs moments</p>
          </a>

          <a
            routerLink="/news"
            class="glass-card-sports p-6 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all cursor-pointer group"
          >
            <div
              class="text-5xl mb-4 group-hover:scale-110 transition-transform"
            >
              📰
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">News</h3>
            <p class="text-gray-300">Actualités sport</p>
          </a>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="container mx-auto px-4 py-16 relative z-10">
        <div class="glass-card-sports p-8">
          <h2 class="text-3xl font-bold text-center mb-8">
            <span
              class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            >
              ArenaZone en Chiffres
            </span>
          </h2>
          <div class="grid md:grid-cols-4 gap-8 text-center">
            <div class="pulse-animation">
              <div class="text-5xl font-bold text-primary mb-2">30+</div>
              <div class="text-gray-300">Équipes NBA</div>
            </div>
            <div class="pulse-animation" style="animation-delay: 0.2s">
              <div class="text-5xl font-bold text-secondary mb-2">100+</div>
              <div class="text-gray-300">Joueurs</div>
            </div>
            <div class="pulse-animation" style="animation-delay: 0.4s">
              <div class="text-5xl font-bold text-primary mb-2">50+</div>
              <div class="text-gray-300">Highlights</div>
            </div>
            <div class="pulse-animation" style="animation-delay: 0.6s">
              <div class="text-5xl font-bold text-secondary mb-2">24/7</div>
              <div class="text-gray-300">Actualités</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer
        class="container mx-auto px-4 py-8 text-center text-gray-400 relative z-10"
      >
        <p>© 2024 ArenaZone - Votre plateforme Sport-Tech</p>
      </footer>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      /* Basketball Background Image */
      :host ::ng-deep .sports-bg-overlay {
        position: relative;
        background-image: url("https://i.pinimg.com/736x/72/5d/05/725d056785dd9b7c362a9962fb856760.jpg");
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
        background-repeat: no-repeat;
      }

      /* Dark overlay for readability */
      :host ::ng-deep .sports-bg-overlay::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
          135deg,
          rgba(15, 23, 42, 0.92) 0%,
          rgba(30, 41, 59, 0.88) 30%,
          rgba(139, 92, 246, 0.25) 70%,
          rgba(59, 130, 246, 0.25) 100%
        );
        z-index: 0;
      }

      /* Animated glow */
      :host ::ng-deep .sports-bg-overlay::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: radial-gradient(
            circle at 20% 30%,
            rgba(139, 92, 246, 0.3) 0%,
            transparent 50%
          ),
          radial-gradient(
            circle at 80% 70%,
            rgba(59, 130, 246, 0.3) 0%,
            transparent 50%
          );
        z-index: 1;
        animation: pulse-glow 8s ease-in-out infinite;
      }

      @keyframes pulse-glow {
        0%,
        100% {
          opacity: 0.4;
        }
        50% {
          opacity: 0.8;
        }
      }

      /* Content above overlays */
      header,
      section,
      footer {
        position: relative;
        z-index: 10;
      }

      /* Enhanced glass cards */
      :host ::ng-deep .glass-card-sports {
        background: rgba(30, 41, 59, 0.7) !important;
        backdrop-filter: blur(20px) saturate(180%) !important;
        border: 1px solid rgba(139, 92, 246, 0.4) !important;
        box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.1) !important;
      }

      :host ::ng-deep .glass-card-sports:hover {
        background: rgba(30, 41, 59, 0.85) !important;
        border-color: rgba(139, 92, 246, 0.7) !important;
      }

      /* Floating animation */
      @keyframes float {
        0%,
        100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-20px);
        }
      }

      .float-animation {
        animation: float 6s ease-in-out infinite;
      }

      /* Pulse animation */
      @keyframes pulse {
        0%,
        100% {
          transform: scale(1);
          opacity: 1;
        }
        50% {
          transform: scale(1.05);
          opacity: 0.9;
        }
      }

      .pulse-animation {
        animation: pulse 3s ease-in-out infinite;
      }

      /* Text glow */
      h1,
      h2,
      h3 {
        text-shadow: 0 0 30px rgba(139, 92, 246, 0.6);
      }

      /* Responsive */
      @media (max-width: 768px) {
        :host ::ng-deep .sports-bg-overlay {
          background-attachment: scroll;
        }
      }
    `,
  ],
})
export class HomeComponent {
  constructor(public authService: AuthService, private router: Router) {}
}
