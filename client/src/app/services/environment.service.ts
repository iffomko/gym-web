import { Injectable } from '@angular/core';
import { Environment } from '../domain/environment';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EnvironmentService {
  private config: Environment = {};
  isLoaded = false;

  constructor(private http: HttpClient) {
  }

  initConfig() {
    return this.http.get<Environment>("env/env-specific.json")
      .pipe(
        map(config => {
          this.config = config;
          this.isLoaded = true;
          return config;
        })
      );
  }

  getEnvironment(): Environment {
    return this.config;
  }
}
