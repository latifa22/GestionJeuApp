import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
 
import { Jeu } from './jeu.service';
import { CurrentUser } from './auth.service';
 
export interface Partie {
  id?: number;
  startedAt: string;
  ville: string;
  lieuDetail: string;
  jeu: string | Jeu;
  nbJoueurs: number;
  dureeEffective: number;
  commentaire: string;
  userAccount?: string | CurrentUser | null;
}
 
export interface PartieFormData {
  startedAt: string;
  ville: string;
  lieuDetail: string;
  jeuId: number;
  nbJoueurs: number;
  dureeEffective: number;
  commentaire: string;
  userAccountId?: number;
}
 
@Injectable({
  providedIn: 'root'
})
export class PartieService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8082/api/parties';
 
  getAll(): Observable<Partie[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.member ?? response['hydra:member'] ?? response)
    );
  }
 
  getAllForUser(userId: number): Observable<Partie[]> {
    return this.getAll().pipe(
      map(parties => parties.filter(partie => this.isOwnedByUser(partie, userId)))
    );
  }
 
  getOne(id: number): Observable<Partie> {
    return this.http.get<Partie>(`${this.apiUrl}/${id}`);
  }
 
  create(partie: PartieFormData): Observable<Partie> {
    return this.http.post<Partie>(this.apiUrl, this.toApiPayload(partie), {
      headers: new HttpHeaders({
        'Content-Type': 'application/ld+json'
      })
    });
  }
 
  update(id: number, partie: Partial<PartieFormData>): Observable<Partie> {
    return this.http.patch<Partie>(`${this.apiUrl}/${id}`, this.toApiPayload(partie), {
      headers: new HttpHeaders({
        'Content-Type': 'application/merge-patch+json'
      })
    });
  }
 
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
 
  isOwnedByUser(partie: Partie, userId: number): boolean {
    if (!partie.userAccount) {
      return false;
    }
 
    if (typeof partie.userAccount === 'string') {
      return partie.userAccount.endsWith(`/${userId}`);
    }
 
    return partie.userAccount.id === userId;
  }
 
  private toApiPayload(partie: Partial<PartieFormData>): any {
    const payload: any = { ...partie };
 
    if (partie.jeuId !== undefined) {
      payload.jeu = `/api/jeux/${partie.jeuId}`;
      delete payload.jeuId;
    }
 
    if (partie.userAccountId !== undefined) {
      payload.userAccount = `/api/users/${partie.userAccountId}`;
      delete payload.userAccountId;
    }
 
    return payload;
  }
}
 
