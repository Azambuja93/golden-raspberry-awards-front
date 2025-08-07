import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { NgIf, NgFor } from '@angular/common';

interface ProducerInterval {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

interface StudioWinCount {
  name: string;
  winCount: number;
}

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [CommonModule, NgIf, NgFor]
})
export class DashboardComponent implements OnInit {
  minIntervals: ProducerInterval[] = [];
  maxIntervals: ProducerInterval[] = [];
  topStudio: StudioWinCount | null = null;
  topYear: number | null = null;
  topWinners: { title: string }[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getWinners(0, 100).subscribe((winners) => {
      this.calculateIntervals(winners);
      this.calculateTopStudio(winners);
      this.calculateTopYear(winners);
      console.log(winners);
    });
  }

  private calculateIntervals(winners: any[]) {
    const producerMap: { [key: string]: number[] } = {};

    winners.forEach((movie) => {
      movie.producers.forEach((producer: string) => {
        if (!producerMap[producer]) producerMap[producer] = [];
        producerMap[producer].push(movie.year);
      });
    });

    const intervals: ProducerInterval[] = [];

    Object.entries(producerMap).forEach(([producer, years]) => {
      if (years.length >= 2) {
        const sortedYears = years.sort((a, b) => a - b);
        for (let i = 1; i < sortedYears.length; i++) {
          intervals.push({
            producer,
            interval: sortedYears[i] - sortedYears[i - 1],
            previousWin: sortedYears[i - 1],
            followingWin: sortedYears[i],
          });
        }
      }
    });

    this.minIntervals = [...intervals].sort((a, b) => a.interval - b.interval).slice(0, 1);
    this.maxIntervals = [...intervals].sort((a, b) => b.interval - a.interval).slice(0, 1);
  }

  private calculateTopStudio(winners: any[]) {
    const studioCount: { [studio: string]: number } = {};

    winners.forEach((movie) => {
      movie.studios.forEach((studio: string) => {
        studioCount[studio] = (studioCount[studio] || 0) + 1;
      });
    });

    const top = Object.entries(studioCount)
      .map(([name, count]) => ({ name, winCount: count }))
      .sort((a, b) => b.winCount - a.winCount)[0];

    this.topStudio = top || null;
  }

  private calculateTopYear(winners: any[]) {
    const yearCount: { [year: number]: { count: number; titles: string[] } } = {};

    winners.forEach((movie) => {
      if (!yearCount[movie.year]) {
        yearCount[movie.year] = { count: 0, titles: [] };
      }
      yearCount[movie.year].count++;
      yearCount[movie.year].titles.push(movie.title);
    });

    const top = Object.entries(yearCount)
      .map(([year, data]) => ({ year: +year, ...data }))
      .sort((a, b) => b.count - a.count)[0];

    this.topYear = top?.year || null;
    this.topWinners = top?.titles.map((title) => ({ title })) || [];
  }
}
