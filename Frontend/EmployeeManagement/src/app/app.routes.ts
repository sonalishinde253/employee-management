import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Employee } from './employee/employee';
import { AddEmployee } from './add-employee/add-employee';
import { EditEmployee } from './edit-employee/edit-employee';
import { Register } from './register/register';
import { Login } from './login/login';
import { UserProfile } from './user-profile/user-profile';
import { authGuard } from './services/auth-guard';

export const routes: Routes = [
    
    {path:"",redirectTo:"/login",pathMatch:"full"},

    {path:"login",component:Login},
    {path:"register",component:Register},
    {path:"user-profile",component:UserProfile,canActivate:[authGuard]},

    {path:"dashboard",component:Dashboard,canActivate:[authGuard]},
    {path:"employee",component:Employee,canActivate:[authGuard]},
    {path:"add-employee",component:AddEmployee,canActivate:[authGuard]},
    {path:"edit-employee/:id",component:EditEmployee,canActivate:[authGuard]},

    { path: "**", redirectTo: "login" } 
];
