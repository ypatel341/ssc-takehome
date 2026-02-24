import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, shareReplay } from 'rxjs/operators';
import { User } from './users.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com/users';
  private readonly users$: Observable<User[]>;

  constructor(private http: HttpClient) {
    this.users$ = this.http.get<User[]>(this.baseUrl).pipe(
      shareReplay({ bufferSize: 1, refCount: true }),
      catchError((err) => throwError(() => err))
    );
  }

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`).pipe(
      catchError((err) => throwError(() => err))
    );
  }
}