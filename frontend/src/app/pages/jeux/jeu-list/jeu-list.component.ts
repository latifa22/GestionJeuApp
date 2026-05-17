import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { JeuService } from '../../../services/jeu.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-jeu-list',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './jeu-list.component.html',
  styleUrl: './jeu-list.component.scss'
})
export class JeuList {
  private jeuService = inject(JeuService);
  authService = inject(AuthService);

  jeux$ = this.jeuService.getAll();

  deleteJeu(id: number): void {
    if (!this.authService.isAdmin()) {
      alert('Seul un administrateur peut supprimer un jeu.');
      return;
    }

    if (confirm('Supprimer ce jeu ?')) {
      this.jeuService.delete(id).subscribe(() => {
        this.jeux$ = this.jeuService.getAll();
      });
    }
  }
}