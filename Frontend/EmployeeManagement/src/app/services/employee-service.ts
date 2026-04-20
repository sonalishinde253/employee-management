import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employees } from '../model/Employees';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseURL = "http://localhost:8080/employees";
  constructor(private httpClient:HttpClient){}

  getAllEmployee(page:number,size:number):Observable<any>{
     return this.httpClient.get(`${this.baseURL}/getEmployees?page=${page}&size=${size}`);

  }
  addEmployee(employee:Employees){
    return this.httpClient.post(`${this.baseURL}/addEmployee`,employee);
  }
  deleteEmployee(empId:number){
    return this.httpClient.delete(`${this.baseURL}/deleteEmployee/${empId}`,{ 
      observe: 'response',
      responseType: 'text'
  });
  }
  getEmployeeById(empId:number){
    return this.httpClient.get(`${this.baseURL}/getEmployeeById/${empId}`);
  }
  updateEmployee(employee:Employees){
    return this.httpClient.patch(`${this.baseURL}/updateEmployee`,employee);
  }
}
