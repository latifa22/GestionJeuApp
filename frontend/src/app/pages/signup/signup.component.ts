import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = '';

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    role: ['user' as 'user' | 'admin', Validators.required],
  });

  submit(): void {
    if (this.form.invalid) {
      this.errorMessage = 'Formulaire incomplet.';
      return;
    }

    this.authService.signup(this.form.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/jeux']);
      },
      error: () => {
        this.errorMessage = 'Impossible de créer le compte.';
      }
    });
  }
}