import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiUrl = 'http://localhost:3000'; 

  constructor(private http: HttpClient) {}

  
  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/getUsers`);
  }

  newUser(estudiante: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/newUser`, estudiante);
  }

  putUser(estudiante: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/putUser`, estudiante);
  }

  delUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delUser/${id}`);
  }
}