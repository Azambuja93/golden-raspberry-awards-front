import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WinnerService, TopProducer } from '../../services/winner.service';

@Component({
  selector: 'app-winners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './winners.component.html',
})
export class WinnersComponent implements OnInit {
  topWinners: TopProducer[] = [];

  constructor(private winnerService: WinnerService) {}

  ngOnInit(): void {
    this.winnerService.getTopWinners().subscribe((data) => {
      this.topWinners = data;
    });
  }
}
