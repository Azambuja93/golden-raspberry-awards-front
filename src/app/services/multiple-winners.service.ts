import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface YearWithMultipleWinners {
  year: number;
  winnerCount: number;
}

@Injectable({ providedIn: 'root' })
export class MultipleWinnersService {
  private baseUrl = 'https://challenge.outsera.tech/api/movies';

  constructor(private http: HttpClient) {}

  getYearsWithMultipleWinners(): Observable<YearWithMultipleWinners[]> {
    return this.http.get<{ years: YearWithMultipleWinners[] }>(
      `${this.baseUrl}/yearsWithMultipleWinners`
    ).pipe(
      map(response => response.years)
    );
  }
}
