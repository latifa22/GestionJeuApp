import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface CurrentUser {
  id: number;
  username: string;
  role: 'user' | 'admin';
}

export interface LoginData {
  username: string;
  password: string;
}

export interface SignupData {
  username: string;
  password: string;
  role: 'user' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8082/api/app';

  private currentUserSubject = new BehaviorSubject<CurrentUser | null>(
    this.getStoredUser()
  );

  currentUser$ = this.currentUserSubject.asObservable();

  signup(data: SignupData): Observable<CurrentUser> {
    return this.http.post<CurrentUser>(`${this.apiUrl}/signup`, data).pipe(
      tap(user => this.setCurrentUser(user))
    );
  }

  login(data: LoginData): Observable<CurrentUser> {
    return this.http.post<CurrentUser>(`${this.apiUrl}/login`, data).pipe(
      tap(user => this.setCurrentUser(user))
    );
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): CurrentUser | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'admin';
  }

  private setCurrentUser(user: CurrentUser): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  private getStoredUser(): CurrentUser | null {
    const value = localStorage.getItem('currentUser');

    if (!value) {
      return null;
    }

    return JSON.parse(value);
  }
}