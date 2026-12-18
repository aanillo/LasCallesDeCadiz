import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class CalleService {
    private url = 'data/calles.json';

    constructor(private http: HttpClient) {}

  getCalles(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  getCalle(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  } 
}