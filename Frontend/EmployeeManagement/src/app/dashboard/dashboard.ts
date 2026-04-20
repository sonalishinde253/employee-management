import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { User } from '../model/User';
import { LocalStorageService } from '../services/local-storage-service';
import { Sidebar } from "../sidebar/sidebar";
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,
    RouterLink, // Essential for [routerLink]
    Header,
    Footer, Sidebar, NgIf],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
  //user!: User;
  message ='';
  constructor(private storageService:LocalStorageService,private router:Router){
     const navigation = this.router.getCurrentNavigation();
    this.message = navigation?.extras.state?.['successMsg'];
  }
  ngOnInit(): void {
//   this.user = this.storageService.getUser();
  // console.log(this.user);
   if (!this.message) {
      this.message = history.state.successMsg;
    }

    // Auto-hide the message after 3 seconds
    if (this.message) {
      setTimeout(() => this.message = '', 3000);
    }
  }

  // logout(){
  //   this.storageService.logout();
  //   this.router.navigate(["/login"]);
  // }
}
