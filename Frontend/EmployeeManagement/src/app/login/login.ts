import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../services/auth-service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../services/local-storage-service';

@Component({
  selector: 'app-login',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{
  user = {
    email :'',
    password:'',
    rememberMe : false
  }
  // rememberMe = false;
  successMessage='';
  errorMessage='';
  constructor(private authService:AuthService,
              private router:Router,
              private storageService:LocalStorageService){}
  ngOnInit(): void {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
      this.user.email = savedEmail;
      this.user.rememberMe = true;
    }
  }
  login(loginForm:NgForm){
    if(loginForm.value){
      if (this.user.rememberMe) {
        localStorage.setItem('rememberedEmail', this.user.email); // Save email
      } else {
        localStorage.removeItem('rememberedEmail'); // Clear if unchecked
      }
      this.user = loginForm.value ;
      this.authService.login(this.user).subscribe(
        (response:any)=>{
          if (response.token && response.user) {
              console.log(response);
              this.storageService.saveAuthData(response.token,response.user);
              this.successMessage = "User Login Successfully!!!";
              }
              this.router.navigate(['/dashboard']); 
         },
        (error)=>{
          console.log(error);
          this.errorMessage = error.error;
          this.router.navigate(['/login']); 
        }        
      )
    }else{
      console.log("Form not submitted");
    }
  }
}
