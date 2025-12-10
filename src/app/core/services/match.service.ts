import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Match {
  id: number;
  date: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  status: string;
  league: string;
  sport: string;
}

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private apiUrl = 'http://localhost:5000/api/matches';

  constructor(private http: HttpClient) {}

  getTodayMatches(sport?: string): Observable<Match[]> {
    const url = sport ? `${this.apiUrl}/today?sport=${sport}` : `${this.apiUrl}/today`;
    return this.http.get<Match[]>(url);
  }

  getWeekMatches(sport?: string): Observable<Match[]> {
    const url = sport ? `${this.apiUrl}/week?sport=${sport}` : `${this.apiUrl}/week`;
    return this.http.get<Match[]>(url);
  }

  getMatch(id: number): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/${id}`);
  }
}
