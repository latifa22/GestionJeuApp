import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, switchMap } from 'rxjs';

import { Loan, LoanService } from '../../../services/loan.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [AsyncPipe, DatePipe, RouterLink],
  templateUrl: './loan-list.component.html',
  styleUrl: './loan-list.component.scss'
})
export class LoanList {
  private loanService = inject(LoanService);
  private authService = inject(AuthService);

  currentUser = this.authService.getCurrentUser();
  isAdmin = this.authService.isAdmin();

  
  private refresh$ = new BehaviorSubject<void>(undefined);

  loans$ = this.refresh$.pipe(
    switchMap(() => {
      if (!this.currentUser) {
        return this.loanService.getAllForUser(-1);
      }
      
      return this.isAdmin
        ? this.loanService.getAll()
        : this.loanService.getAllForUser(this.currentUser.id);
    })
  );

  getNomJeu = (loan: Loan) => this.loanService.getNomJeu(loan);
  getUsername = (loan: Loan) => this.loanService.getUsernameEmprunteur(loan);

  markReturned(loan: Loan): void {
    if (!loan.id) {
      return;
    }
    this.loanService.markReturned(loan.id).subscribe(() => {
      this.refresh$.next();
    });
  }

  deleteLoan(loan: Loan): void {
    if (!loan.id) {
      return;
    }
    if (confirm('Supprimer ce prêt ?')) {
      this.loanService.delete(loan.id).subscribe(() => {
        this.refresh$.next();
      });
    }
  }
}