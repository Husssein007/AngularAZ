import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface News {
  id: number;
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  publishedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private apiUrl = 'http://localhost:5000/api/news';

  constructor(private http: HttpClient) {}

  getNews(leagueId?: number, search?: string): Observable<News[]> {
    let url = this.apiUrl;
    const params: string[] = [];
    
    if (leagueId) params.push(`leagueId=${leagueId}`);
    if (search) params.push(`q=${search}`);
    
    if (params.length > 0) {
      url += '?' + params.join('&');
    }
    
    return this.http.get<News[]>(url);
  }
}
