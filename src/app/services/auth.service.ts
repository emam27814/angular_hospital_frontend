// auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

export interface AuthResponse {
  token: string;
  roles: string[];
  username?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient, private router: Router) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage() {
    const token = localStorage.getItem('token');
    const roles = localStorage.getItem('roles');

    if (token && roles) {
      this.currentUserSubject.next({
        token,
        roles: JSON.parse(roles)
      });
    }
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(response => {
          if (response.token && response.roles) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('roles', JSON.stringify(response.roles));
            localStorage.setItem('username', response.username || username);

            const user: AuthResponse = {
              token: response.token,
              roles: response.roles,
              username: response.username || username
            };

            this.currentUserSubject.next(user);
          }
        })
      );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('roles');
    localStorage.removeItem('username');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getCurrentUser(): AuthResponse | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  hasRole(role: string): boolean {
    const user = this.currentUserSubject.value;
    return user ? user.roles.includes(role) : false;
  }

  isAdmin(): boolean {
    return this.hasRole('ROLE_ADMIN');
  }

  isDoctor(): boolean {
    return this.hasRole('ROLE_DOCTOR');
  }

  isPatient(): boolean {
    return this.hasRole('ROLE_PATIENT');
  }

  getToken(): string | null {
    return this.currentUserSubject.value?.token || null;
  }

  register(user: User): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/signup', user);
  }

}
