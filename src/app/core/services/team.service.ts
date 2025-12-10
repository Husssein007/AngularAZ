import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Team {
  id: number;
  name: string;
  city: string;
  logoUrl: string;
  league: string;
  sport: string;
}

export interface TeamDetail extends Team {
  players: Player[];
}

export interface Player {
  id: number;
  firstName: string;
  lastName: string;
  position: string;
  height?: string;
  weight?: string;
  photoUrl?: string;
  teamName: string;
}

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private apiUrl = 'http://localhost:5000/api/teams';

  constructor(private http: HttpClient) {}

  getTeams(sport?: string): Observable<Team[]> {
    const url = sport ? `${this.apiUrl}?sport=${sport}` : this.apiUrl;
    return this.http.get<Team[]>(url);
  }

  getTeam(id: number): Observable<TeamDetail> {
    return this.http.get<TeamDetail>(`${this.apiUrl}/${id}`);
  }
}
