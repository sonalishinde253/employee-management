import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../model/User';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
     private baseURL = "http://localhost:8080/api/auth";
     constructor(private httpClient :HttpClient){}
     register(user:User){
      return this.httpClient.post(`${this.baseURL}/registerUser`,user);
     }
     login(user:User){
      return this.httpClient.post(`${this.baseURL}/login`,user);
     }
     updateProfile(userData:any){
      return this.httpClient.post(`${this.baseURL}/updateProfile`,userData);
     }
}
