import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Highlight {
  id: number;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  date: string;
  sport: string;
}

@Injectable({
  providedIn: 'root'
})
export class HighlightService {
  private apiUrl = 'http://localhost:5000/api/highlights';

  constructor(private http: HttpClient) {}

  getHighlights(range: 'day' | 'week' | 'month' = 'week', sport?: string): Observable<Highlight[]> {
    let url = `${this.apiUrl}?range=${range}`;
    if (sport) {
      url += `&sport=${sport}`;
    }
    return this.http.get<Highlight[]>(url);
  }
}
