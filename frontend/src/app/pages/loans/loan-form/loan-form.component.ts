import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { JeuService } from '../../../services/jeu.service';
import { LoanService, LoanFormData } from '../../../services/loan.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-loan-form',
  standalone: true,
  imports: [AsyncPipe, FormsModule, RouterLink],
  templateUrl: './loan-form.component.html',
  styleUrl: './loan-form.component.scss'
})
export class LoanForm {
  private jeuService = inject(JeuService);
  private loanService = inject(LoanService);
  private authService = inject(AuthService);
  private router = inject(Router);

  jeux$ = this.jeuService.getAll();

  // Formulaire
  jeuId: number | null = null;
  ville = '';
  borrowedAt = this.todayIso();
  dueAt = this.inDaysIso(14);

  errorMessage = '';

  submit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) {
      this.errorMessage = 'Vous devez être connecté.';
      return;
    }
    if (!this.jeuId || !this.ville.trim()) {
      this.errorMessage = 'Sélectionnez un jeu et indiquez une ville.';
      return;
    }

    const data: LoanFormData = {
      jeuId: this.jeuId,
      emprunteurId: user.id,
      borrowedAt: new Date(this.borrowedAt).toISOString(),
      dueAt: new Date(this.dueAt).toISOString(),
      ville: this.ville.trim(),
      status: 'Emprenté'
    };

    this.loanService.create(data).subscribe({
      next: () => this.router.navigate(['/loans']),
      error: err => this.errorMessage = err?.error?.detail ?? 'Erreur lors de la création du prêt.'
    });
  }

  private todayIso(): string {
    return new Date().toISOString().slice(0, 10);
  }

  private inDaysIso(days: number): string {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }
}