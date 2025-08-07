import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Movie {
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  private baseUrl = 'https://challenge.outsera.tech/api/movies';

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 10, year?: number | null, winner?: boolean | null): Observable<any> {
    const params: string[] = [`page=${page}`, `size=${size}`];

    if (year !== null && year !== undefined) {
      params.push(`year=${year}`);
    }

    if (winner !== null && winner !== undefined) {
      params.push(`winner=${winner}`);
    }

    const queryString = params.join('&');
    return this.http.get(`${this.baseUrl}?${queryString}`);
  }
}
