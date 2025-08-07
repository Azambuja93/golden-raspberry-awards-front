import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudioService, Studio } from '../../services/studio.service';

@Component({
  selector: 'app-studios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './studios.component.html',
})
export class StudiosComponent implements OnInit {
  studios: Studio[] = [];

  constructor(private studioService: StudioService) {}

  ngOnInit(): void {
    this.studioService.getWinningStudios().subscribe((data) => {
      this.studios = data.sort((a, b) => b.winCount - a.winCount); // ordem decrescente
    });
  }
}
