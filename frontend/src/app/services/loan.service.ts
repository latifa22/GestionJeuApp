import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';

import { Jeu } from './jeu.service';
import { CurrentUser } from './auth.service';

export type LoanStatus = 'Emprenté' | 'retourné' | 'retard';

export interface Loan {
  id?: number;
  jeu: string | Jeu;
  emprunteur: string | CurrentUser;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string | null;
  ville: string;
  status: LoanStatus;
}

export interface LoanFormData {
  jeuId: number;
  emprunteurId: number;
  borrowedAt: string;
  dueAt: string;
  ville: string;
  status?: LoanStatus;
}

export interface LoanByLocation {
  id: number;
  ville: string;
  status: LoanStatus;
  borrowedAt: string;
  dueAt: string;
  returnedAt: string | null;
  jeu: { id: number; nom: string } | null;
  emprunteur: { id: number; username: string } | null;
}

export interface JeuAvailability {
  jeuId: number;
  jeuNom: string;
  villes: VilleAvailability[];
}

export interface VilleAvailability {
  ville: string;
  enCours: number;
  retournes: number;
  disponible: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8082/api/loans';
  private jeuxUrl = 'http://localhost:8082/api/jeux';

  getAll(): Observable<Loan[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.member ?? response['hydra:member'] ?? response)
    );
  }

  getAllForUser(userId: number): Observable<Loan[]> {
    return this.getAll().pipe(
      map(loans => loans.filter(loan => this.isOwnedByUser(loan, userId)))
    );
  }

  getByLocation(ville: string): Observable<LoanByLocation[]> {
    const url = `${this.apiUrl}/by-location/${encodeURIComponent(ville)}`;
    return this.http.get<LoanByLocation[]>(url);
  }

  getAvailability(jeuId: number): Observable<JeuAvailability> {
    return this.http.get<JeuAvailability>(`${this.jeuxUrl}/${jeuId}/availability`);
  }

  getOne(id: number): Observable<Loan> {
    return this.http.get<Loan>(`${this.apiUrl}/${id}`);
  }

  create(data: LoanFormData): Observable<Loan> {
    return this.http.post<Loan>(this.apiUrl, this.toApiPayload(data), {
      headers: new HttpHeaders({ 'Content-Type': 'application/ld+json' })
    });
  }

  update(id: number, data: Partial<LoanFormData> & { returnedAt?: string }): Observable<Loan> {
    return this.http.patch<Loan>(`${this.apiUrl}/${id}`, this.toApiPayload(data), {
      headers: new HttpHeaders({ 'Content-Type': 'application/merge-patch+json' })
    });
  }

  markReturned(id: number): Observable<Loan> {
    const now = new Date().toISOString();
    return this.update(id, { returnedAt: now, status: 'retourné' });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  isOwnedByUser(loan: Loan, userId: number): boolean {
    if (!loan.emprunteur) {
      return false;
    }
    if (typeof loan.emprunteur === 'string') {
      return loan.emprunteur.endsWith(`/${userId}`);
    }
    return loan.emprunteur.id === userId;
  }

  getNomJeu(loan: Loan): string {
    if (typeof loan.jeu === 'object' && loan.jeu !== null) {
      return (loan.jeu as Jeu).nom;
    }
    return loan.jeu;
  }

  getUsernameEmprunteur(loan: Loan): string {
    if (typeof loan.emprunteur === 'object' && loan.emprunteur !== null) {
      return (loan.emprunteur as CurrentUser).username;
    }
    return loan.emprunteur;
  }

  private toApiPayload(data: Partial<LoanFormData> & { returnedAt?: string }): any {
    const payload: any = { ...data };
    if (data.jeuId !== undefined) {
      payload.jeu = `/api/jeux/${data.jeuId}`;
      delete payload.jeuId;
    }
    if (data.emprunteurId !== undefined) {
      payload.emprunteur = `/api/users/${data.emprunteurId}`;
      delete payload.emprunteurId;
    }
    return payload;
  }
}