import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Partie, PartieService } from '../../../services/partie.service';
import { Jeu } from '../../../services/jeu.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-partie-list',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './partie-list.component.html',
  styleUrl: './partie-list.component.scss'
})
export class PartieList {
  private partieService = inject(PartieService);
  private authService = inject(AuthService);

  currentUser = this.authService.getCurrentUser();

  parties$ = this.currentUser
    ? this.partieService.getAllForUser(this.currentUser.id)
    : this.partieService.getAllForUser(-1);

  deletePartie(partie: Partie): void {
    if (!this.currentUser || !partie.id) {
      return;
    }

    if (!this.partieService.isOwnedByUser(partie, this.currentUser.id)) {
      alert('Vous ne pouvez supprimer que vos propres parties.');
      return;
    }

    if (confirm('Supprimer cette partie ?')) {
      this.partieService.delete(partie.id).subscribe(() => {
        this.parties$ = this.partieService.getAllForUser(this.currentUser!.id);
      });
    }
  }

  getNomJeu(partie: Partie): string {
    if (typeof partie.jeu === 'object' && partie.jeu !== null) {
      return (partie.jeu as Jeu).nom;
    }

    return partie.jeu;
  }
}