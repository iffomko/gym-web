import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { basicAuthInterceptor } from './utils/interceptors/basic-auth-interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { EnvironmentService } from './services/environment.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([basicAuthInterceptor])),
    provideAnimations(),
    provideToastr(),
    provideAppInitializer(() => {
      const environmentService = inject(EnvironmentService);
      return environmentService.initConfig();
    })
  ]
};
