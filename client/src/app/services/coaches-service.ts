import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Coach } from '../domain/coach';

const BASE_URL = '/api/v1/coaches';

@Injectable({
  providedIn: 'root'
})
export class CoachesService {
  constructor(private http: HttpClient) {
  }

  loadCoaches(): Observable<Coach[]> {
    return this.http.get<Coach[]>(BASE_URL);
  }
}
