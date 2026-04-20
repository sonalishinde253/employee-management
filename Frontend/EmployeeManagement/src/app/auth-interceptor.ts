import { HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LocalStorageService } from './services/local-storage-service';
import { Injectable } from '@angular/core';
@Injectable()
export class AuthInterceptor implements HttpInterceptor{
  constructor(private storageService:LocalStorageService){

  }
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let authReq = req;
    const token = this.storageService.getToken();
    if(token != null){
        authReq = req.clone({
          headers : req.headers.set('Authorization', 'Bearer '+token)
        });
    }
    return next.handle(authReq);
  }
  
}