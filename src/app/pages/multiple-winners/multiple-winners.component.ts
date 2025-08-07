import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultipleWinnersService, YearWithMultipleWinners } from '../../services/multiple-winners.service';

@Component({
  selector: 'app-multiple-winners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './multiple-winners.component.html',
})
export class MultipleWinnersComponent implements OnInit {
  years: YearWithMultipleWinners[] = [];

  constructor(private service: MultipleWinnersService) {}

  ngOnInit(): void {
    this.service.getYearsWithMultipleWinners().subscribe((data) => {
      this.years = data;
    });
  }
}
