import { Component, signal } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
// import { Sidebar } from "./sidebar/sidebar";
import { Footer } from "./footer/footer";
import { CommonModule } from '@angular/common';
import { LocalStorageService } from './services/local-storage-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, 
            Header, 
            Footer, 
            RouterModule,
            CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('EmployeeManagement');
  constructor(private router:Router,private storageService:LocalStorageService){}
  showLayout(): boolean {
    const publicPages = ['/login', '/register', '/'];
    // This returns true if the current URL is NOT in the publicPages list
    return !publicPages.includes(this.router.url);
  }
    logout(){
      this.storageService.logout();
      this.router.navigate(["/login"]);
    }
}
