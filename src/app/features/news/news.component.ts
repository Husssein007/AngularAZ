import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NewsService, News } from '../../core/services/news.service';

@Component({
  selector: 'app-news',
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
              placeholder="Rechercher dans les news..."
              class="w-full px-4 py-2 bg-dark-lighter border border-white border-opacity-10 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </header>

      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-8">Actualités</h1>

        @if (loading) {
          <div class="grid md:grid-cols-2 gap-6">
            @for (i of [1,2,3,4,5,6]; track i) {
              <div class="glass-card overflow-hidden animate-pulse">
                <div class="bg-dark-lighter h-48"></div>
                <div class="p-4">
                  <div class="bg-dark-lighter h-4 rounded mb-2"></div>
                  <div class="bg-dark-lighter h-3 rounded w-2/3"></div>
                </div>
              </div>
            }
          </div>
        } @else if (news.length === 0) {
          <div class="text-center py-16">
            <p class="text-xl text-gray-400">Aucune actualité disponible</p>
          </div>
        } @else {
          <div class="grid md:grid-cols-2 gap-6">
            @for (item of news; track item.id) {
              <a [href]="item.url" target="_blank" class="glass-card overflow-hidden hover:scale-105 transition-transform">
                @if (item.imageUrl) {
                  <img [src]="item.imageUrl" [alt]="item.title" class="w-full h-48 object-cover" />
                } @else {
                  <div class="w-full h-48 bg-dark-lighter flex items-center justify-center text-6xl">
                    📰
                  </div>
                }
                <div class="p-4">
                  <h3 class="font-bold text-lg mb-2 line-clamp-2">{{ item.title }}</h3>
                  <p class="text-sm text-gray-400 line-clamp-3 mb-3">{{ item.description }}</p>
                  <div class="text-xs text-gray-500">
                    {{ item.publishedAt | date:'medium' }}
                  </div>
                </div>
              </a>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .line-clamp-3 {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class NewsComponent implements OnInit {
  news: News[] = [];
  loading = true;
  searchQuery = '';
  private searchTimeout: any;

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews(): void {
    this.loading = true;
    this.newsService.getNews(undefined, this.searchQuery || undefined).subscribe({
      next: (data) => {
        this.news = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading news', err);
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.loadNews();
    }, 500);
  }
}
