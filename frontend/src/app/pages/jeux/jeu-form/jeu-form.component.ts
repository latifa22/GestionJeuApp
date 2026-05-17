import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { JeuService } from '../../../services/jeu.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-jeu-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './jeu-form.component.html',
  styleUrl: './jeu-form.component.scss'
})
export class JeuForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  jeuService = inject(JeuService);
  private authService = inject(AuthService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  isEdit = !!this.id;
  error = '';

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    auteurPrincipal: ['', Validators.required],
    editeur: ['', Validators.required],
    anneePublication: [2000, [Validators.required, Validators.min(1)]],
    nombreJoueursMin: [1, [Validators.required, Validators.min(1)]],
    nombreJoueursMax: [4, [Validators.required, Validators.min(1)]],
    dureeMin: [30, [Validators.required, Validators.min(1)]],
    dureeMax: [60, [Validators.required, Validators.min(1)]],
    mecaniquePrincipale: ['cooperation', Validators.required],
    description: ['', Validators.required],
  });

  constructor() {
    if (!this.authService.isAdmin()) {
      alert('Seul un administrateur peut ajouter ou modifier un jeu.');
      this.router.navigate(['/jeux']);
      return;
    }

    if (this.isEdit) {
      this.jeuService.getOne(this.id).subscribe({
        next: jeu => {
          this.form.patchValue(jeu);
        },
        error: err => {
          console.error(err);
          this.error = 'Impossible de charger le jeu.';
        }
      });
    }
  }

  submit(): void {
    this.error = '';

    if (!this.authService.isAdmin()) {
      alert('Seul un administrateur peut ajouter ou modifier un jeu.');
      this.router.navigate(['/jeux']);
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Le formulaire est incomplet.';
      return;
    }

    const jeu = this.form.getRawValue();

    if (this.isEdit) {
      this.jeuService.update(this.id, jeu).subscribe({
        next: () => {
          this.router.navigate(['/jeux']);
        },
        error: err => {
          console.error(err);
          this.error = 'Erreur lors de la modification du jeu.';
        }
      });
    } else {
      this.jeuService.create(jeu).subscribe({
        next: () => {
          this.router.navigate(['/jeux']);
        },
        error: err => {
          console.error(err);
          this.error = 'Erreur lors de l’ajout du jeu.';
        }
      });
    }
  }
}