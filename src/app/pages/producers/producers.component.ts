import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProducerService, ProducerInterval } from '../../services/producer.service';

@Component({
  selector: 'app-producers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producers.component.html',
})
export class ProducersComponent implements OnInit {
  maxIntervals: ProducerInterval[] = [];
  minIntervals: ProducerInterval[] = [];

  constructor(private producerService: ProducerService) {}

  ngOnInit(): void {
    this.producerService.getIntervals().subscribe({
      next: (data) => {
        this.minIntervals = data.min;
        this.maxIntervals = data.max;
      },
      error: (err) => {
        console.error('Erro ao buscar intervalos:', err);
      },
    });
  }
  
}
