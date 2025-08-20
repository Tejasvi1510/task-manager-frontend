import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';

import { catchError } from 'rxjs/operators';

import { Observable ,throwError} from 'rxjs';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router:Router) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Attach JWT if present
    const token = localStorage.getItem('jwtToken');
    let authReq = req;

    if (token) {
      authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // 🔴 Token expired or unauthorized
          alert('Session expired. Please log in again.');
          localStorage.removeItem('token');  // clear old token
          this.router.navigate(['/login']);     // redirect to login
        }
        return throwError(() => error);
      })
    );
  }
}
