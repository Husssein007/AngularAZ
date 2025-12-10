import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TeamService, Team } from '../../core/services/team.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen">
      <header class="glass-card mx-4 mt-4 p-4 mb-8">
        <div class="container mx-auto flex justify-between items-center">
          <a routerLink="/" class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ArenaZone
          </a>
          <nav class="flex gap-6">
            <button (click)="filterBySport(null)" [class.text-primary]="!selectedSport" class="hover:text-primary">
              Toutes
            </button>
            <button (click)="filterBySport('NBA')" [class.text-primary]="selectedSport === 'NBA'" class="hover:text-primary">
              NBA
            </button>
            <button (click)="filterBySport('Football')" [class.text-primary]="selectedSport === 'Football'" class="hover:text-primary">
              Football
            </button>
          </nav>
        </div>
      </header>

      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-8">Équipes</h1>

        @if (loading) {
          <div class="grid md:grid-cols-4 gap-6">
            @for (i of [1,2,3,4,5,6,7,8]; track i) {
              <div class="glass-card p-6 animate-pulse">
                <div class="bg-dark-lighter h-24 w-24 rounded-full mx-auto mb-4"></div>
                <div class="bg-dark-lighter h-4 rounded mb-2"></div>
                <div class="bg-dark-lighter h-3 rounded w-2/3 mx-auto"></div>
              </div>
            }
          </div>
        } @else if (teams.length === 0) {
          <div class="text-center py-16">
            <p class="text-xl text-gray-400">Aucune équipe disponible</p>
          </div>
        } @else {
          <div class="grid md:grid-cols-4 gap-6">
            @for (team of teams; track team.id) {
              <a [routerLink]="['/teams', team.id]" class="glass-card p-6 hover:scale-105 transition-transform text-center">
                @if (team.logoUrl) {
                  <img [src]="team.logoUrl" [alt]="team.name" class="h-24 w-24 mx-auto mb-4 object-contain" />
                } @else {
                  <div class="h-24 w-24 mx-auto mb-4 bg-dark-lighter rounded-full flex items-center justify-center text-3xl">
                    🏀
                  </div>
                }
                <h3 class="font-bold text-lg mb-1">{{ team.name }}</h3>
                <p class="text-sm text-gray-400">{{ team.city }}</p>
                <span class="inline-block mt-2 px-3 py-1 bg-primary bg-opacity-20 text-primary text-xs rounded-full">
                  {{ team.sport }}
                </span>
              </a>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class TeamsComponent implements OnInit {
  teams: Team[] = [];
  loading = true;
  selectedSport: string | null = null;

  constructor(private teamService: TeamService) {}

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading = true;
    this.teamService.getTeams(this.selectedSport || undefined).subscribe({
      next: (data) => {
        this.teams = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading teams', err);
        this.loading = false;
      }
    });
  }

  filterBySport(sport: string | null): void {
    this.selectedSport = sport;
    this.loadTeams();
  }
}
