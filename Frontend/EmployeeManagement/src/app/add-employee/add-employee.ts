import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { EmployeeService } from '../services/employee-service';
import { Employees } from '../model/Employees';

@Component({
  selector: 'app-add-employee',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  employee = {
    empId :'',
    empName : '',
    designation:'',
    salary:'',
    email:''
  }
  employees:Employees[]=[];
  successMessage ='';
  errorMessage ='';
  currentPage :number =1;
  totalPages : number = 0;
  pageSize : number =5;
  constructor(
    private employeeService:EmployeeService,
    private router:Router){}
   getAllEmployees(page:number){
    this.employeeService.getAllEmployee(page,this.pageSize).subscribe((response)=>{
      this.employees = response.content;
      this.totalPages = response.totalPages;
      this.currentPage = page;
      console.log(this.employees)
    })
  }
  onSubmit(employeeForm:NgForm){
    if(employeeForm.valid){
        console.log(employeeForm.value);
        this.employeeService.addEmployee(employeeForm.value).subscribe(
          (response:any) => {    
              if (response.status === 200) {
              console.log("Employee Added Successfully!!!");
              this.successMessage = "Employee Added Successfully!!!";
              }
               this.router.navigate(['/employee']); 
              // this.getAllEmployees();
            },
            (error) => {
              console.log(error);
              console.log('Error Status:', error.status); 
              this.errorMessage = error.error;
              // this.getAllEmployees();
               this.router.navigate(['/employee']); 
            })        
    }else{
      console.log("form not submmited");
    }
  }
  back(){
    this.router.navigate(['/employee']);
  }
}
