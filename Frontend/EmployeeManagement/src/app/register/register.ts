import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { from } from 'rxjs';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-register',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user = {
    userName:'',
    email:'',
    password:''
  }
  successMessage='';
  errorMessage='';
  constructor(private authService:AuthService,private router:Router){}
  register(form:NgForm){
    if(form.valid){
      this.authService.register(form.value).subscribe(
        (response:any)=>{
          this.user = response;
          if (response.status === 200) {
              console.log("User Registered Successfully!!!");
              this.successMessage = "User Registered Successfully!!!";
              }
              this.router.navigate(['/login']); 
         },
        (error)=>{
          console.log(error);
          this.errorMessage = error.error;
          this.router.navigate(['/register']); 
        })
        console.log(form.value);
    }else{
      console.log("From not submitted");
    }
  }
}
