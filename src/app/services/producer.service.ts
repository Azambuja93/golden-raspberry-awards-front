import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProducerInterval {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

@Injectable({ providedIn: 'root' })
export class ProducerService {
  private baseUrl = 'https://challenge.outsera.tech/api/movies';

  constructor(private http: HttpClient) {}

  getIntervals(): Observable<{ min: ProducerInterval[]; max: ProducerInterval[] }> {
    return this.http.get<{ min: ProducerInterval[]; max: ProducerInterval[] }>(
      `${this.baseUrl}/maxMinWinIntervalForProducers`
    );
  }
}
