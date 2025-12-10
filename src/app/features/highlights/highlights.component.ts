import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HighlightService, Highlight } from '../../core/services/highlight.service';

@Component({
  selector: 'app-highlights',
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
        <h1 class="text-4xl font-bold mb-8">Highlights</h1>

        @if (loading) {
          <div class="grid md:grid-cols-3 gap-6">
            @for (i of [1,2,3,4,5,6]; track i) {
              <div class="glass-card p-4 animate-pulse">
                <div class="bg-dark-lighter h-48 rounded-lg mb-4"></div>
                <div class="bg-dark-lighter h-4 rounded mb-2"></div>
                <div class="bg-dark-lighter h-3 rounded w-2/3"></div>
              </div>
            }
          </div>
        } @else if (highlights.length === 0) {
          <div class="text-center py-16">
            <p class="text-xl text-gray-400">Aucun highlight disponible pour le moment</p>
          </div>
        } @else {
          <div class="grid md:grid-cols-3 gap-6">
            @for (highlight of highlights; track highlight.id) {
              <div class="glass-card overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                <img [src]="highlight.thumbnailUrl" [alt]="highlight.title" class="w-full h-48 object-cover" />
                <div class="p-4">
                  <h3 class="font-bold mb-2">{{ highlight.title }}</h3>
                  <div class="flex justify-between text-sm text-gray-400">
                    <span>{{ highlight.sport }}</span>
                    <span>{{ highlight.date | date:'short' }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class HighlightsComponent implements OnInit {
  highlights: Highlight[] = [];
  loading = true;
  selectedSport: string | null = null;

  constructor(private highlightService: HighlightService) {}

  ngOnInit(): void {
    this.loadHighlights();
  }

  loadHighlights(): void {
    this.loading = true;
    this.highlightService.getHighlights('week', this.selectedSport || undefined).subscribe({
      next: (data) => {
        this.highlights = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading highlights', err);
        this.loading = false;
      }
    });
  }

  filterBySport(sport: string | null): void {
    this.selectedSport = sport;
    this.loadHighlights();
  }
}
