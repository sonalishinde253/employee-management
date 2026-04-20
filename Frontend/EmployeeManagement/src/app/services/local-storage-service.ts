import { Injectable } from '@angular/core';
import { User } from '../model/User';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private token:string = 'auth-token';
  private user :string = 'auth-user';

  public saveAuthData(token: string, user: any): void {
    window.localStorage.removeItem(this.token);
    window.localStorage.removeItem(this.user);

    window.localStorage.setItem(this.token, token);
    // Objects must be stringified before saving
    window.localStorage.setItem(this.user, JSON.stringify(user));
  }
public setUser(user:any){
  
  window.localStorage.removeItem(this.user);
  window.localStorage.setItem(this.user, JSON.stringify(user));
}
  public getToken():string|null {
    return window.localStorage.getItem( this.token);
  }

  public getUser():any{
    const user = window.localStorage.getItem(this.user);
    return user ? JSON.parse(user): null;
  }
  public logout(){
    window.localStorage.clear();
  }
  public isLoggedIn():boolean{
    return !this.getToken();
  }

}
