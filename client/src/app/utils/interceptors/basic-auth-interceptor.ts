import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../domain/user';
import { inject } from '@angular/core';
import { EnvironmentService } from '../../services/environment.service';

const backendUrl = {
  url: '',
  isInit: false
}

export function basicAuthInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  const backendUrl = getBackendUrl()
  const authHeader = getAuthHeader();
  const authReq = req.clone({
    url: backendUrl + req.url,
    setHeaders: {
      Authorization: authHeader
    }
  });
  return next(authReq);
}

const getAuthHeader = () => {
  const user = currentUser();
  if (!user) {
    return '';
  }
  const credits = btoa(`${user.phone}:${user.password}`)
  return `Basic ${credits}`;
}

const currentUser = () => {
  const currentUser = localStorage.getItem('user')
  if (!currentUser) {
    return undefined;
  }
  return <User>JSON.parse(currentUser)
}

const getBackendUrl = () => {
  if (backendUrl.isInit) {
    return backendUrl.url;
  }
  const environmentService = inject(EnvironmentService);
  if (!environmentService.isLoaded) {
    return '';
  }
  const env = environmentService.getEnvironment();
  if (!env.backendUrl) {
    console.error('Backend URL is missing');
    return '';
  }
  backendUrl.isInit = true;
  backendUrl.url = env.backendUrl;
  return env.backendUrl;
}
