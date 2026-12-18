import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class BarrioService {
    private url = 'data/barrios.json';

    constructor(private http: HttpClient) {}

  getBarrios(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  getBarrio(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  } 
}