import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, of, switchMap } from 'rxjs';

import { LoanService } from '../../../services/loan.service';

@Component({
  selector: 'app-loan-by-location',
  standalone: true,
  imports: [AsyncPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './loan-by-location.component.html',
  styleUrl: './loan-by-location.component.scss'
})
export class LoanByLocation {
  private loanService = inject(LoanService);

  ville = '';

  // Recherche déclenchée par un Subject
  private search$ = new BehaviorSubject<string | null>(null);

  loans$ = this.search$.pipe(
    switchMap(v => v ? this.loanService.getByLocation(v) : of(null))
  );

  search(): void {
    if (this.ville.trim()) {
      this.search$.next(this.ville.trim());
    }
  }
}