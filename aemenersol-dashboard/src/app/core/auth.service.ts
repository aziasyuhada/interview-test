import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, from, map, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { LOGIN_URL, readToken } from './api';

const TOKEN_KEY = 'aem_token';
export const LOCAL_TOKEN = 'local-pouchdb-token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenState = signal<string | null>(localStorage.getItem(TOKEN_KEY));

  readonly token = this.tokenState.asReadonly();

  isLoggedIn(): boolean {
    return !!this.tokenState();
  }

  isLocalSession(): boolean {
    return this.tokenState() === LOCAL_TOKEN;
  }

  login(username: string, password: string): Observable<string> {
    return this.http.post<unknown>(LOGIN_URL, { username, password }).pipe(
      map((body) => {
        const token = readToken(body);
        if (!token) {
          throw new Error('Login response did not include a token.');
        }
        return token;
      }),
      catchError(() => this.loginWithPouchDb(username, password)),
      tap((token) => {
        localStorage.setItem(TOKEN_KEY, token);
        this.tokenState.set(token);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.tokenState.set(null);
  }

  private loginWithPouchDb(username: string, password: string): Observable<string> {
    const api = window.electronAPI;
    if (!api?.loginLocal) {
      return throwError(() => new Error('Login failed'));
    }

    return from(api.loginLocal(username, password)).pipe(
      switchMap((ok) => (ok ? of(LOCAL_TOKEN) : throwError(() => new Error('Local login failed')))),
    );
  }
}
