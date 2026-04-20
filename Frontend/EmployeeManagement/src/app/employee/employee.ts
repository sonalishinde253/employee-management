import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee-service';
import { CommonModule } from '@angular/common';
import { Employees } from '../model/Employees';
import { Router, RouterLink } from "@angular/router";
@Component({
  selector: 'app-employee',
  imports: [CommonModule, RouterLink],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee implements OnInit {
employees:Employees[]=[];
// employee:Employees;
successMessage ='';
errorMessage ='';
currentPage :number =1;
totalPages : number = 0;
pageSize : number =5;

  constructor(private employeeService:EmployeeService,private router:Router){}
  ngOnInit(): void {
    this.getAllEmployees(this.currentPage);
  }
  getAllEmployees(page :number):void{
    this.employeeService.getAllEmployee(page,this.pageSize).subscribe((response)=>{
      this.employees = response.content;
      this.totalPages = response.totalPages;
      this.currentPage = page;
      console.log(this.employees);
    })
  }
  get pageNumbers():number[]{
    return Array.from({length:this.totalPages},(_,i) => i+1);
  }
  deleteEmployee(empId:number){
    this.employeeService.deleteEmployee(empId).subscribe(
         (response) => {    
          if (response.status === 200) {
           console.log("Employee Deleted Successfully!!!");
           this.successMessage = "Employee Deleted Successfully!!!";
          }
           this.getAllEmployees(this.currentPage);
        },
         (error) => {
          console.log(error);
          console.log('Error Status:', error.status); 
          this.errorMessage = error.error;
           this.getAllEmployees(this.currentPage);
        }
    )   
  }
  editEmployee(empId:number){
    // this.employeeService.getEmployeeById(empId).subscribe((response:any)=>{
      // this.employees = response;
      // console.log(this.employees);
        this.router.navigate(['/edit-employee', empId]);
    // })
  }
}
