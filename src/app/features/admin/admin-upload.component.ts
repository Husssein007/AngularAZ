import { CommonModule } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  PlayersService,
  type Player,
} from "../../core/services/players.service";
import { TeamsService, type Team } from "../../core/services/teams.service";
import {
  UploadService,
  type UploadStats,
} from "../../core/services/upload.service";
import { ImageUploadComponent } from "../../shared/components/image-upload/image-upload.component";

@Component({
  selector: "app-admin-upload",
  standalone: true,
  imports: [CommonModule, FormsModule, ImageUploadComponent],
  template: `
    <div class="admin-upload-page">
      <div class="container mx-auto px-4 py-8">
        <!-- Header -->
        <div class="header mb-8">
          <h1 class="text-4xl font-bold mb-2">
            <span
              class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            >
              Image Upload Manager
            </span>
          </h1>
          <p class="text-gray-300">
            Upload and manage images for players, teams, highlights, and news
          </p>
        </div>

        <!-- Stats -->
        @if (stats) {
        <div class="glass-card p-6 mb-8">
          <h2 class="text-2xl font-bold mb-4">Upload Statistics</h2>
          <div class="grid md:grid-cols-5 gap-4">
            <div class="stat-card">
              <p class="stat-label">Total Files</p>
              <p class="stat-value">{{ stats.totalFiles }}</p>
            </div>
            <div class="stat-card">
              <p class="stat-label">Total Size</p>
              <p class="stat-value">{{ stats.totalSizeFormatted }}</p>
            </div>
            <div class="stat-card">
              <p class="stat-label">Players</p>
              <p class="stat-value">
                {{ stats.byEntityType["player"]?.count || 0 }}
              </p>
            </div>
            <div class="stat-card">
              <p class="stat-label">Teams</p>
              <p class="stat-value">
                {{ stats.byEntityType["team"]?.count || 0 }}
              </p>
            </div>
            <div class="stat-card">
              <p class="stat-label">Highlights</p>
              <p class="stat-value">
                {{ stats.byEntityType["highlight"]?.count || 0 }}
              </p>
            </div>
          </div>
        </div>
        }

        <!-- Tabs -->
        <div class="tabs mb-6">
          <button
            *ngFor="let tab of tabs"
            class="tab"
            [class.active]="activeTab === tab.id"
            (click)="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Player Upload -->
        @if (activeTab === 'player') {
        <div class="glass-card p-6">
          <h2 class="text-2xl font-bold mb-4">Upload Player Photo</h2>

          <!-- Player Selection -->
          <div class="mb-6">
            <label class="block text-sm font-medium mb-2">Select Player</label>
            <select
              [(ngModel)]="selectedPlayerId"
              class="form-select w-full bg-dark-card border border-gray-600 rounded-lg px-4 py-2"
            >
              <option [value]="null">-- Select a player --</option>
              @for (player of players; track player.id) {
              <option [value]="player.id">
                {{ player.firstName }} {{ player.lastName }} ({{
                  player.teamName
                }})
              </option>
              }
            </select>
          </div>

          @if (selectedPlayerId) {
          <app-image-upload
            label="Upload Player Photo"
            entityType="player"
            [currentImageUrl]="getPlayerImage(selectedPlayerId)"
            (imageUploaded)="onPlayerImageUploaded($event)"
          >
          </app-image-upload>
          }
        </div>
        }

        <!-- Team Upload -->
        @if (activeTab === 'team') {
        <div class="glass-card p-6">
          <h2 class="text-2xl font-bold mb-4">Upload Team Logo</h2>

          <!-- Team Selection -->
          <div class="mb-6">
            <label class="block text-sm font-medium mb-2">Select Team</label>
            <select
              [(ngModel)]="selectedTeamId"
              class="form-select w-full bg-dark-card border border-gray-600 rounded-lg px-4 py-2"
            >
              <option [value]="null">-- Select a team --</option>
              @for (team of teams; track team.id) {
              <option [value]="team.id">
                {{ team.name }} ({{ team.leagueName }})
              </option>
              }
            </select>
          </div>

          @if (selectedTeamId) {
          <app-image-upload
            label="Upload Team Logo"
            entityType="team"
            [currentImageUrl]="getTeamImage(selectedTeamId)"
            (imageUploaded)="onTeamImageUploaded($event)"
          >
          </app-image-upload>
          }
        </div>
        }

        <!-- Highlight Upload -->
        @if (activeTab === 'highlight') {
        <div class="glass-card p-6">
          <h2 class="text-2xl font-bold mb-4">Upload Highlight Thumbnail</h2>
          <p class="text-gray-300 mb-6">
            Upload thumbnails for video highlights. Coming soon!
          </p>
        </div>
        }

        <!-- News Upload -->
        @if (activeTab === 'news') {
        <div class="glass-card p-6">
          <h2 class="text-2xl font-bold mb-4">Upload News Image</h2>
          <p class="text-gray-300 mb-6">
            Upload images for news articles. Coming soon!
          </p>
        </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .admin-upload-page {
        min-height: 100vh;
      }

      .header {
        text-align: center;
      }

      .stat-card {
        background: rgba(30, 41, 59, 0.5);
        padding: 1rem;
        border-radius: 0.5rem;
        text-align: center;
      }

      .stat-label {
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.6);
        margin-bottom: 0.5rem;
      }

      .stat-value {
        font-size: 1.5rem;
        font-weight: bold;
        color: #8b5cf6;
      }

      .tabs {
        display: flex;
        gap: 0.5rem;
        border-bottom: 2px solid rgba(139, 92, 246, 0.2);
      }

      .tab {
        padding: 0.75rem 1.5rem;
        background: transparent;
        border: none;
        color: rgba(255, 255, 255, 0.6);
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        border-bottom: 2px solid transparent;
        margin-bottom: -2px;
      }

      .tab:hover {
        color: rgba(255, 255, 255, 0.9);
      }

      .tab.active {
        color: #8b5cf6;
        border-bottom-color: #8b5cf6;
      }

      .form-select {
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%238b5cf6'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 0.75rem center;
        background-size: 1.5rem;
        padding-right: 2.5rem;
      }

      .form-select:focus {
        outline: none;
        border-color: #8b5cf6;
      }
    `,
  ],
})
export class AdminUploadComponent implements OnInit {
  uploadService = inject(UploadService);
  private playersService = inject(PlayersService);
  private teamsService = inject(TeamsService);

  activeTab: "player" | "team" | "highlight" | "news" = "player";
  stats: UploadStats | null = null;
  players: Player[] = [];
  teams: Team[] = [];
  selectedPlayerId: number | null = null;
  selectedTeamId: number | null = null;

  tabs = [
    { id: "player" as const, label: "Players" },
    { id: "team" as const, label: "Teams" },
    { id: "highlight" as const, label: "Highlights" },
    { id: "news" as const, label: "News" },
  ];

  ngOnInit(): void {
    this.loadStats();
    this.loadPlayers();
    this.loadTeams();
  }

  loadStats(): void {
    this.uploadService.getUploadStats().subscribe({
      next: (stats: UploadStats) => {
        this.stats = stats;
      },
      error: (error: any) => {
        console.error("Error loading stats:", error);
      },
    });
  }

  loadPlayers(): void {
    this.playersService.getPlayers().subscribe({
      next: (players: Player[]) => {
        this.players = players;
      },
      error: (error: any) => {
        console.error("Error loading players:", error);
      },
    });
  }

  loadTeams(): void {
    this.teamsService.getTeams().subscribe({
      next: (teams: Team[]) => {
        this.teams = teams;
      },
      error: (error: any) => {
        console.error("Error loading teams:", error);
      },
    });
  }

  getPlayerImage(playerId: number): string | undefined {
    return this.players.find((p) => p.id === playerId)?.photoUrl;
  }

  getTeamImage(teamId: number): string | undefined {
    return this.teams.find((t) => t.id === teamId)?.logoUrl;
  }

  onPlayerImageUploaded(imageUrl: string): void {
    if (!this.selectedPlayerId) return;

    this.uploadService
      .updatePlayerPhoto(this.selectedPlayerId, imageUrl)
      .subscribe({
        next: () => {
          console.log("Player photo updated successfully");
          this.loadPlayers(); // Reload to show updated image
          this.loadStats(); // Reload stats
        },
        error: (error: any) => {
          console.error("Error updating player photo:", error);
        },
      });
  }

  onTeamImageUploaded(imageUrl: string): void {
    if (!this.selectedTeamId) return;

    this.uploadService.updateTeamLogo(this.selectedTeamId, imageUrl).subscribe({
      next: () => {
        console.log("Team logo updated successfully");
        this.loadTeams(); // Reload to show updated image
        this.loadStats(); // Reload stats
      },
      error: (error: any) => {
        console.error("Error updating team logo:", error);
      },
    });
  }
}
