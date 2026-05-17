import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map, switchMap, tap } from 'rxjs';

import { Partie, PartieService } from '../../../services/partie.service';
import { Jeu } from '../../../services/jeu.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-partie-detail',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './partie-detail.component.html',
  styleUrl: './partie-detail.component.scss'
})
export class PartieDetail {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private partieService = inject(PartieService);
  private authService = inject(AuthService);

  currentUser = this.authService.getCurrentUser();

  partie$ = this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    switchMap(id => this.partieService.getOne(id)),
    tap(partie => {
      if (!this.currentUser || !this.partieService.isOwnedByUser(partie, this.currentUser.id)) {
        alert('Vous ne pouvez consulter que vos propres parties.');
        this.router.navigate(['/parties']);
      }
    })
  );

  getNomJeu(partie: Partie): string {
    if (typeof partie.jeu === 'object' && partie.jeu !== null) {
      return (partie.jeu as Jeu).nom;
    }

    return partie.jeu;
  }
}