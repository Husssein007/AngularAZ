import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatchService, Match } from '../../core/services/match.service';

@Component({
  selector: 'app-matches',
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
              Tous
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
        <div class="flex gap-4 mb-8">
          <button 
            (click)="viewMode = 'today'; loadMatches()" 
            [class.btn-primary]="viewMode === 'today'"
            [class.btn-secondary]="viewMode !== 'today'"
            class="px-6 py-2 rounded-lg font-semibold">
            Aujourd'hui
          </button>
          <button 
            (click)="viewMode = 'week'; loadMatches()" 
            [class.btn-primary]="viewMode === 'week'"
            [class.btn-secondary]="viewMode !== 'week'"
            class="px-6 py-2 rounded-lg font-semibold">
            Cette semaine
          </button>
        </div>

        @if (loading) {
          <div class="space-y-4">
            @for (i of [1,2,3,4,5]; track i) {
              <div class="glass-card p-6 animate-pulse">
                <div class="flex justify-between items-center">
                  <div class="bg-dark-lighter h-6 w-32 rounded"></div>
                  <div class="bg-dark-lighter h-8 w-16 rounded"></div>
                  <div class="bg-dark-lighter h-6 w-32 rounded"></div>
                </div>
              </div>
            }
          </div>
        } @else if (matches.length === 0) {
          <div class="text-center py-16">
            <p class="text-xl text-gray-400">Aucun match disponible</p>
          </div>
        } @else {
          <div class="space-y-4">
            @for (match of matches; track match.id) {
              <div class="glass-card p-6 hover:scale-[1.02] transition-transform">
                <div class="flex justify-between items-center">
                  <div class="flex-1 text-right">
                    <h3 class="font-bold text-lg">{{ match.homeTeam }}</h3>
                  </div>
                  
                  <div class="mx-8 text-center">
                    @if (match.status === 'Final' || match.homeScore !== null) {
                      <div class="text-3xl font-bold">
                        {{ match.homeScore }} - {{ match.awayScore }}
                      </div>
                      <span class="text-xs text-green-400">Terminé</span>
                    } @else {
                      <div class="text-sm text-gray-400">
                        {{ match.date | date:'short' }}
                      </div>
                      <span class="text-xs text-primary">À venir</span>
                    }
                  </div>
                  
                  <div class="flex-1">
                    <h3 class="font-bold text-lg">{{ match.awayTeam }}</h3>
                  </div>
                </div>
                
                <div class="mt-4 flex justify-between text-sm text-gray-400">
                  <span>{{ match.league }}</span>
                  <span class="px-2 py-1 bg-primary bg-opacity-20 text-primary rounded">{{ match.sport }}</span>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class MatchesComponent implements OnInit {
  matches: Match[] = [];
  loading = true;
  selectedSport: string | null = null;
  viewMode: 'today' | 'week' = 'today';

  constructor(private matchService: MatchService) {}

  ngOnInit(): void {
    this.loadMatches();
  }

  loadMatches(): void {
    this.loading = true;
    const service$ = this.viewMode === 'today' 
      ? this.matchService.getTodayMatches(this.selectedSport || undefined)
      : this.matchService.getWeekMatches(this.selectedSport || undefined);

    service$.subscribe({
      next: (data) => {
        this.matches = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading matches', err);
        this.loading = false;
      }
    });
  }

  filterBySport(sport: string | null): void {
    this.selectedSport = sport;
    this.loadMatches();
  }
}
