import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface Movie {
  producers: string[];
  winner: boolean;
}

export interface TopProducer {
  name: string;
  winCount: number;
}

@Injectable({ providedIn: 'root' })
export class WinnerService {
  private baseUrl = 'https://challenge.outsera.tech/api/movies';

  constructor(private http: HttpClient) {}

  getTopWinners(): Observable<TopProducer[]> {
    return this.http
      .get<{ content: Movie[] }>(`${this.baseUrl}?winner=true&page=0&size=5000`)
      .pipe(
        map((response) => {
          const countMap = new Map<string, number>();

          for (const movie of response.content) {
            for (const producer of movie.producers) {
              countMap.set(producer, (countMap.get(producer) || 0) + 1);
            }
          }

          const maxCount = Math.max(...countMap.values());

          return Array.from(countMap.entries())
            .filter(([_, count]) => count === maxCount)
            .map(([name, winCount]) => ({ name, winCount }));
        })
      );
  }
}
