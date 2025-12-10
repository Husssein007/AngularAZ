import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";

export interface Team {
  id: number;
  name: string;
  city: string;
  logoUrl: string;
  leagueName: string;
  sport: string;
}

@Injectable({
  providedIn: "root",
})
export class TeamsService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/teams`;

  getTeams(sport?: string): Observable<Team[]> {
    let url = this.apiUrl;

    if (sport) {
      url += `?sport=${encodeURIComponent(sport)}`;
    }

    return this.http.get<Team[]>(url);
  }

  getTeam(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
