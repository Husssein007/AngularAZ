import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PlayerService, Player } from '../../core/services/player.service';

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen">
      <header class="glass-card mx-4 mt-4 p-4 mb-8">
        <div class="container mx-auto flex justify-between items-center">
          <a routerLink="/" class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ArenaZone
          </a>
          <div class="flex-1 max-w-md mx-8">
            <input 
              type="text" 
              [(ngModel)]="searchQuery"
              (ngModelChange)="onSearchChange()"
              placeholder="Rechercher un joueur..."
              class="w-full px-4 py-2 bg-dark-lighter border border-white border-opacity-10 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </header>

      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-8">Joueurs</h1>

        @if (loading) {
          <div class="grid md:grid-cols-3 gap-6">
            @for (i of [1,2,3,4,5,6]; track i) {
              <div class="glass-card p-4 animate-pulse">
                <div class="flex items-center gap-4">
                  <div class="bg-dark-lighter h-16 w-16 rounded-full"></div>
                  <div class="flex-1">
                    <div class="bg-dark-lighter h-4 rounded mb-2"></div>
                    <div class="bg-dark-lighter h-3 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else if (players.length === 0) {
          <div class="text-center py-16">
            <p class="text-xl text-gray-400">Aucun joueur trouvé</p>
          </div>
        } @else {
          <div class="grid md:grid-cols-3 gap-6">
            @for (player of players; track player.id) {
              <a [routerLink]="['/players', player.id]" class="glass-card p-4 hover:scale-105 transition-transform">
                <div class="flex items-center gap-4">
                  @if (player.photoUrl) {
                    <img [src]="player.photoUrl" [alt]="player.firstName + ' ' + player.lastName" 
                         class="h-16 w-16 rounded-full object-cover" />
                  } @else {
                    <div class="h-16 w-16 rounded-full bg-dark-lighter flex items-center justify-center text-2xl">
                      👤
                    </div>
                  }
                  <div class="flex-1">
                    <h3 class="font-bold">{{ player.firstName }} {{ player.lastName }}</h3>
                    <p class="text-sm text-gray-400">{{ player.position }}</p>
                    <p class="text-xs text-gray-500">{{ player.teamName }}</p>
                  </div>
                </div>
              </a>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class PlayersComponent implements OnInit {
  players: Player[] = [];
  loading = true;
  searchQuery = '';
  private searchTimeout: any;

  constructor(private playerService: PlayerService) {}

  ngOnInit(): void {
    this.loadPlayers();
  }

  loadPlayers(): void {
    this.loading = true;
    this.playerService.getPlayers(undefined, this.searchQuery || undefined).subscribe({
      next: (data) => {
        this.players = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading players', err);
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.loadPlayers();
    }, 500);
  }
}
