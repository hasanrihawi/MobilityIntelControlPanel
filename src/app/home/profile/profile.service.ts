import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { retry, catchError, retryWhen, take, delay, concatMap } from 'rxjs/operators';
import { environment } from '@env/environment';
import { AuthService } from '@app/auth/auth.service';
import { BusinessInfo } from '../models/profile.model';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor(private http: HttpClient) {}
  userServiceRoute = '/users';
  businessServiceRoute = '/Business';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  getBusinessInfo$(userId: string): Observable<BusinessInfo> {
    return null;
  }
}
