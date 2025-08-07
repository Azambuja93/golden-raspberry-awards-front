import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ⬅️ IMPORTADO AQUI
import { MovieService, Movie } from '../../services/movie.service';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule], // ⬅️ IMPORTADO AQUI
  templateUrl: './movies.component.html',
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];
  page = 0;
  size = 10;
  totalPages = 0;

  filterYear: number | null = null;
  filterWinner: string = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    let parsedWinner: boolean | null = null;
    if (this.filterWinner === 'true') parsedWinner = true;
    else if (this.filterWinner === 'false') parsedWinner = false;
  
    this.movieService
      .getAll(this.page, this.size, this.filterYear, parsedWinner)
      .subscribe((response) => {
        this.movies = response.content;
        this.totalPages = response.totalPages;
      });
  }
  

  nextPage(): void {
    if (this.page + 1 < this.totalPages) {
      this.page++;
      this.loadMovies();
    }
  }

  previousPage(): void {
    if (this.page > 0) {
      this.page--;
      this.loadMovies();
    }
  }

  onYearChange(event: any): void {
    this.filterYear = event ? +event : null;
    this.loadMovies();
  }

  onWinnerChange(value: string): void {
    this.filterWinner = value;
    this.loadMovies();
  }
  
  
}
