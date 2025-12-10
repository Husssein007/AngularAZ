import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

export interface PlayerDetail extends Player {
  team: {
    id: number;
    name: string;
    city: string;
    logoUrl: string;
    league: string;
    sport: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private apiUrl = 'http://localhost:5000/api/players';

  constructor(private http: HttpClient) {}

  getPlayers(teamId?: number, search?: string): Observable<Player[]> {
    let url = this.apiUrl;
    const params: string[] = [];
    
    if (teamId) params.push(`teamId=${teamId}`);
    if (search) params.push(`search=${search}`);
    
    if (params.length > 0) {
      url += '?' + params.join('&');
    }
    
    return this.http.get<Player[]>(url);
  }

  getPlayer(id: number): Observable<PlayerDetail> {
    return this.http.get<PlayerDetail>(`${this.apiUrl}/${id}`);
  }
}
