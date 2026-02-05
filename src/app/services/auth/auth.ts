import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl: string = 'http://localhost:3000';

  private http = inject(HttpClient);

  login(email: string, password: string) {
    const data = { email, password };
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  };
}
