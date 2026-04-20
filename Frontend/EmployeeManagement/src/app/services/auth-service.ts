import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../model/User';
import { LocalStorageService } from './local-storage-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
     private baseURL = "http://localhost:8080/api/auth";
     constructor(private httpClient :HttpClient,private localStorage:LocalStorageService){}
     register(user:User){
      return this.httpClient.post(`${this.baseURL}/registerUser`,user);
     }
     login(user:User){
      return this.httpClient.post(`${this.baseURL}/login`,user);
     }
     updateProfile(userData:any){
      return this.httpClient.post(`${this.baseURL}/updateProfile`,userData);
     }
    isLoggedIn(): boolean {
      // !! converts the result to a boolean (true if token exists, false if null)
      return !!this.localStorage.getToken();
    }
}
