import { Component, OnInit } from '@angular/core';
import { User } from '../model/User';
import { FormsModule, NgForm } from "@angular/forms";
import { NgIf } from '@angular/common';
import { LocalStorageService } from '../services/local-storage-service';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  imports: [FormsModule, NgIf],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile implements OnInit{
  user :User ={
    userName:'',
    email:'',
    role :'',
    image : ''
  };
   selectedFile: File | null = null;
  constructor(private authService:AuthService ,
            private router:Router,
            private storageService : LocalStorageService){}
  ngOnInit(): void {
    this.user = this.storageService.getUser();
  }
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }
  updateProfile(userForm:NgForm){
    if(userForm.valid){
       console.log(userForm.value);
      const formData = new FormData();
      formData.append('userName',userForm.value.userName);
      formData.append('email', userForm.value.email);
      formData.append('role',userForm.value.userRole);
    
    // Append the file if one was selected
    if (this.selectedFile) {
      formData.append('imageFile', this.selectedFile);
    }
    this.authService.updateProfile(formData).subscribe((response:any)=>{
      console.log(response); 
      this.storageService.setUser(response.user);
      this.router.navigate(["/dashboard"], { 
         state: { successMsg: response.message } 
      });
    },
    (error)=>{
      console.log(error);
    });

    }else{
      console.log("Form not submitting");
    }
  }
}
