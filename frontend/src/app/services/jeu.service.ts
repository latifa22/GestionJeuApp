import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface Jeu {
  id?: number;
  nom: string;
  auteurPrincipal: string;
  editeur: string;
  anneePublication: number;
  nombreJoueursMin: number;
  nombreJoueursMax: number;
  dureeMin: number;
  dureeMax: number;
  mecaniquePrincipale: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class JeuService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8082/api/jeux';

  readonly mecaniques = [
    'cooperation',
    'placement_ouvriers',
    'deck_building',
    'draft',
    'encheres',
    'gestion_ressources',
    'controle_territoire',
    'collection',
    'bluff',
    'majorite',
  ];

  getAll(): Observable<Jeu[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.member ?? response['hydra:member'] ?? response)
    );
  }

  getOne(id: number): Observable<Jeu> {
    return this.http.get<Jeu>(`${this.apiUrl}/${id}`);
  }

  create(jeu: Jeu): Observable<Jeu> {
    return this.http.post<Jeu>(this.apiUrl, jeu, {
      headers: new HttpHeaders({
        'Content-Type': 'application/ld+json'
      })
    });
  }

  update(id: number, jeu: Partial<Jeu>): Observable<Jeu> {
    return this.http.patch<Jeu>(`${this.apiUrl}/${id}`, jeu, {
      headers: new HttpHeaders({
        'Content-Type': 'application/merge-patch+json'
      })
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}