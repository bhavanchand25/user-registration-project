import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post('/api/register', data);
  }

  login(data: any) {
    return this.http.post('/api/login', data);
  }
}
