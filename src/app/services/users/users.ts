import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Users {
  private apiUrl: string = 'http://localhost:3000';

  private http = inject(HttpClient);

  getAll() {
    return this.http.get(`${this.apiUrl}/users/getall`);
  }

  create(name: string, email: string, password: string) {
    const data = { name, email, password };
    return this.http.post(`${this.apiUrl}/users/create`, data);
  };
}
