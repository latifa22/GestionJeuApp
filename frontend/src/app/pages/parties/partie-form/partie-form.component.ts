import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
 
import { PartieService } from '../../../services/partie.service';
import { JeuService } from '../../../services/jeu.service';
import { AuthService } from '../../../services/auth.service';
 
@Component({
  selector: 'app-partie-form',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './partie-form.component.html',
  styleUrl: './partie-form.component.scss'
})
export class PartieForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private partieService = inject(PartieService);
  private jeuService = inject(JeuService);
  private authService = inject(AuthService);
 
  jeux$ = this.jeuService.getAll();
 
  id = Number(this.route.snapshot.paramMap.get('id'));
  isEdit = !!this.id;
 
  errorMessage = '';
 
  form = this.fb.nonNullable.group({
    startedAt: ['', Validators.required],
    ville: ['', Validators.required],
    lieuDetail: ['', Validators.required],
    jeuId: [1, Validators.required],
    nbJoueurs: [1, [Validators.required, Validators.min(1)]],
    dureeEffective: [30, [Validators.required, Validators.min(1)]],
    commentaire: [''],
  });
 
  constructor() {
    if (this.isEdit) {
      this.partieService.getOne(this.id).subscribe(partie => {
        let jeuId = 1;
 
        if (typeof partie.jeu === 'string') {
          const parts = partie.jeu.split('/');
          jeuId = Number(parts[parts.length - 1]);
        } else if (partie.jeu?.id) {
          jeuId = partie.jeu.id;
        }
 
        this.form.patchValue({
          startedAt: partie.startedAt.slice(0, 16),
          ville: partie.ville,
          lieuDetail: partie.lieuDetail,
          jeuId,
          nbJoueurs: partie.nbJoueurs,
          dureeEffective: partie.dureeEffective,
          commentaire: partie.commentaire ?? '',
        });
      });
    }
  }
 
  submit(): void {
    this.errorMessage = '';
 
    if (this.form.invalid) {
      this.errorMessage = 'Formulaire incomplet ou invalide.';
      this.form.markAllAsTouched();
      return;
    }
 
    const raw = this.form.getRawValue();
 
    const startedAtIso = raw.startedAt.length === 16
      ? `${raw.startedAt}:00`
      : raw.startedAt;
 
    const currentUser = this.authService.getCurrentUser();
 
    const partiePayload = {
      startedAt: startedAtIso,
      ville: raw.ville,
      lieuDetail: raw.lieuDetail,
      jeuId: raw.jeuId,
      nbJoueurs: raw.nbJoueurs,
      dureeEffective: raw.dureeEffective,
      commentaire: raw.commentaire ?? '',
      // En création : on rattache la partie à l'utilisateur connecté
      // (obligatoire pour la question 10 — sinon la partie n'est rattachée
      // à personne et n'apparaît pas dans "Mes parties").
      ...(this.isEdit ? {} : { userAccountId: currentUser?.id }),
    };
 
    if (this.isEdit) {
      this.partieService.update(this.id, partiePayload).subscribe({
        next: () => this.router.navigate(['/parties']),
        error: (err) => {
          console.error('Erreur lors de la modification de la partie', err);
          this.errorMessage = this.formatError(err);
        }
      });
    } else {
      this.partieService.create(partiePayload).subscribe({
        next: () => this.router.navigate(['/parties']),
        error: (err) => {
          console.error('Erreur lors de la création de la partie', err);
          this.errorMessage = this.formatError(err);
        }
      });
    }
  }
 
  private formatError(err: any): string {
    if (err?.error?.['hydra:description']) {
      return err.error['hydra:description'];
    }
    if (err?.error?.detail) {
      return err.error.detail;
    }
    if (err?.message) {
      return err.message;
    }
    return 'Une erreur est survenue lors de l\'enregistrement de la partie.';
  }
}
