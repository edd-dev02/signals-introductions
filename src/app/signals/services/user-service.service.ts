import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject( HttpClient );
  private url = 'https://jsonplaceholder.typicode.com/users'

  getUserById( id: number ): Observable<User> {

    return this.http.get<User>(`${ this.url }/${ id }`)
      .pipe(
        tap(data => console.log(data))
      );

  }
}
