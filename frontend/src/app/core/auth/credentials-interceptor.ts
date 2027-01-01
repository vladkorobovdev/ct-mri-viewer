import { HttpInterceptorFn } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('http://localhost:8080')) { // TODO: move to environment
    return next(req);
  }

  return next(req.clone({ withCredentials: true }));
};
