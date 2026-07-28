// export interface ApiKey {}
import { HttpInterceptorFn } from '@angular/common/http';

export const ApiKey: HttpInterceptorFn = (req, next) => {
const cloned = req.clone({
  setHeaders: {
    'x-api-key': '9f4d6cf7-e04b-4b6c-9e81-0d629a82331c'
  }
})

  return next(cloned);
};