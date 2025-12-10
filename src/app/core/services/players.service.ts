import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";

export interface Player {
  id: number;
  firstName: string;
  lastName: string;
  position: string;
  height: string;
  weight: number;
  photoUrl: string;
  teamName: string;
}

@Injectable({
  providedIn: "root",
})
export class PlayersService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/players`;

  getPlayers(teamId?: number, search?: string): Observable<Player[]> {
    let url = this.apiUrl;
    const params: string[] = [];

    if (teamId) {
      params.push(`teamId=${teamId}`);
    }

    if (search) {
      params.push(`search=${encodeURIComponent(search)}`);
    }

    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }

    return this.http.get<Player[]>(url);
  }

  getPlayer(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
