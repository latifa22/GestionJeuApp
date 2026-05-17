import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, shareReplay, switchMap } from 'rxjs';

import { LoanService } from '../../../services/loan.service';
import { JeuService } from '../../../services/jeu.service';

@Component({
  selector: 'app-jeu-detail',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './jeu-detail.component.html',
  styleUrl: './jeu-detail.component.scss'
})
export class JeuDetail {
  private route = inject(ActivatedRoute);
  private jeuService = inject(JeuService);
  private loanService = inject(LoanService);

  private id$ = this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    shareReplay(1)
  );
 
  jeu$ = this.id$.pipe(
    switchMap(id => this.jeuService.getOne(id))
  );
  availability$ = this.id$.pipe(
    switchMap(id => this.loanService.getAvailability(id))
  );
}