import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Studio {
  name: string;
  winCount: number;
}

@Injectable({ providedIn: 'root' })
export class StudioService {
  private baseUrl = 'https://challenge.outsera.tech/api/movies';

  constructor(private http: HttpClient) {}

  getWinningStudios(): Observable<Studio[]> {
    return this.http
      .get<{ studios: Studio[] }>(`${this.baseUrl}/studiosWithWinCount`)
      .pipe(map((response) => response.studios));
  }
}
