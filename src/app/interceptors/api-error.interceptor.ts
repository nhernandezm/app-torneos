import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const ApiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMsg = 'Unexpected error, please try again later.';

      if (error.error instanceof ErrorEvent) {
        console.error('Network error:', error.error.message);
        errorMsg = `Network error: ${error.error.message}`;
      } else {
        console.error(`Backend returned code ${error.status}`, error.error);
        errorMsg = error.error?.message || `Error ${error.status}: ${error.statusText}`;
      }

      alert(errorMsg); // 👈 Aquí se maneja globalmente
      return throwError(() => new Error(errorMsg));
    })
  );
};