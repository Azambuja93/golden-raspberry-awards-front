import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

interface Movie {
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private baseUrl = 'https://challenge.outsera.tech/api';

  constructor(private http: HttpClient) {}

  getWinners(page = 0, size = 100): Observable<Movie[]> {
    return this.http
      .get<{ content: Movie[] }>(`${this.baseUrl}/movies?winner=true&page=${page}&size=${size}`)
      .pipe(map((res) => res.content));
  }
  
  
}
