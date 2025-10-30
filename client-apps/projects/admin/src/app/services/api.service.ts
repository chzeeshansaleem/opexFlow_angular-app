import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { apiUrl } from '../utils/api.util';

@Injectable({
    providedIn: 'root',
})
export class ApiService {
    private uri = apiUrl;

    constructor(
        private router: Router,
        private http: HttpClient
    ) {}

    post(url: string, body?: any): Observable<any> {
        return this.http.post(this.uri + url, body).pipe(
            map((response: any) => response),
            catchError((error: HttpErrorResponse) => {
                this.handleError(error);
                return throwError(() => error);
            })
        );
    }

    get(url: string, params?: any): Observable<any> {
        return this.http.get(this.uri + url, { params }).pipe(
            map((response: any) => response),
            catchError((error: HttpErrorResponse) => {
                this.handleError(error);
                return throwError(() => error);
            })
        );
    }

    patch(url: string, body: any): Observable<any> {
        return this.http.patch(this.uri + url, body).pipe(
            map((response: any) => response),
            catchError((error: HttpErrorResponse) => {
                this.handleError(error);
                return throwError(() => error);
            })
        );
    }

    delete(url: string): Observable<any> {
        return this.http.delete(this.uri + url).pipe(
            map((response: any) => response),
            catchError((error: HttpErrorResponse) => {
                this.handleError(error);
                return throwError(() => error);
            })
        );
    }

    put(url: string, body: any): Observable<any> {
        return this.http.put(this.uri + url, body).pipe(
            map((response: any) => response),
            catchError((error: HttpErrorResponse) => {
                this.handleError(error);
                return throwError(() => error);
            })
        );
    }

    private handleError(error: HttpErrorResponse): void {
        if (error.status === 401) {
            this.router.navigate(['/auth/login']);
        }
    }
}
