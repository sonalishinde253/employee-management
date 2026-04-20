import { AfterContentChecked, Component, OnInit } from '@angular/core';
import { User } from '../model/User';
import { LocalStorageService } from '../services/local-storage-service';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit,AfterContentChecked{
 user!: User;
   constructor(private router:Router, private storageService:LocalStorageService){
     
   }
  ngAfterContentChecked(): void {
    this.user = this.storageService.getUser();
    console.log(this.user);
  }
   ngOnInit(): void {
      this.user = this.storageService.getUser();
      console.log(this.user);
   }
   
  toggleSidebar() {
    const body = document.body;
    if (body.classList.contains('sidebar-collapse')) {
      body.classList.remove('sidebar-collapse');
      body.classList.add('sidebar-open');
    } else {
      body.classList.add('sidebar-collapse');
      body.classList.remove('sidebar-open');
    }
  }
  logout(){
    this.storageService.logout();
    this.router.navigate(["/login"]);  
  }
}


