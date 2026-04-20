import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Employee } from './employee/employee';
import { AddEmployee } from './add-employee/add-employee';
import { EditEmployee } from './edit-employee/edit-employee';
import { Register } from './register/register';
import { Login } from './login/login';
import { UserProfile } from './user-profile/user-profile';

export const routes: Routes = [
    
    {path:"",redirectTo:"/login",pathMatch:"full"},

    {path:"login",component:Login},
    {path:"register",component:Register},
    {path:"user-profile",component:UserProfile},

    {path:"dashboard",component:Dashboard},
    {path:"employee",component:Employee},
    {path:"add-employee",component:AddEmployee},
    {path:"edit-employee/:id",component:EditEmployee},

    { path: "**", redirectTo: "login" } 
];
