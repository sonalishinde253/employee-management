import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../services/employee-service';
import { Employees } from '../model/Employees';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-employee',
  imports: [FormsModule,CommonModule],
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.css',
})
export class EditEmployee implements OnInit{
  successMessage ='';
  errorMessage ='';
  employee ={
    empId:'',
    empName :'',
    designation: '',
    salary : '',
    email:''
  }
  constructor(private router:Router,private route:ActivatedRoute,private employeeService:EmployeeService){}
  ngOnInit(): void {
    const empId = this.route.snapshot.params['id'];
    this.employeeService.getEmployeeById(empId).subscribe((data:any)=>{
      this.employee = Array.isArray(data) ? data[0]: data ;
      console.log(data);
    })
  }
  onSubmit(employeeForm:NgForm){
     if(employeeForm.valid){
        console.log(employeeForm.value);
        this.employeeService.updateEmployee(employeeForm.value).subscribe(
          (response:any) => {    
              if (response.status === 200) {
              console.log("Employee Updated Successfully!!!");
              this.successMessage = "Employee Updated Successfully!!!";
              }
               this.router.navigate(['/employee']); 
            },
            (error) => {
              console.log(error);
              console.log('Error Status:', error.status); 
              this.errorMessage = error.error;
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
