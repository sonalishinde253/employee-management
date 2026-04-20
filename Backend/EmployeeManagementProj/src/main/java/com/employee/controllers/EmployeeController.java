package com.employee.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.employee.entities.Employee;
import com.employee.repository.EmployeeRepository;

@RestController
@RequestMapping("/employees")
@CrossOrigin(origins="http://localhost:4200")
public class EmployeeController {
	
	@Autowired
	private EmployeeRepository employeeRepo;
	
	@GetMapping("/getEmployees")  //http://localhost:8080/employees
	public Page<Employee> getAllEmployees(@RequestParam int page,@RequestParam int size){
		
		PageRequest pageRequest = PageRequest.of(page - 1, size);
		Page<Employee> pages = employeeRepo.findAll(pageRequest);
//		List<Employee> employees = pages.getContent();
//		return employeeRepo.findAll();
		return pages;
	}
	@PostMapping("/addEmployee")
	public ResponseEntity<String> addEmployee(@RequestBody Employee emp){
		try {
			System.out.println(emp);
			 emp.setEmpId(null);// <--- FORCE THIS TO NULL for new records		        
			employeeRepo.save(emp);
			return new ResponseEntity<>("Employee Added Successfully",HttpStatus.OK);
		}catch(Exception e) {
			return new ResponseEntity<>("Error:Could not add employee due to "+e.getMessage(),HttpStatus.INTERNAL_SERVER_ERROR);
			
		}
	}
	@DeleteMapping("/deleteEmployee/{empId}")
	public ResponseEntity<String> deleteEmployee(@PathVariable Integer empId) {
		try {
			if(!employeeRepo.existsById(empId)) {
				return new ResponseEntity<>("Error : Employee with ID "+ empId+" not found",HttpStatus.NOT_FOUND);
			}
			employeeRepo.deleteById(empId);
			return new ResponseEntity<>("Employee Deleted Successfully",HttpStatus.OK);
		}catch(Exception e) {
			return new ResponseEntity<>("Error:Could not delete employee due to "+e.getMessage(),HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	@GetMapping("/getEmployeeById/{empId}")
	public Employee getEmployeeById(@PathVariable Integer empId) {
		return employeeRepo.findById(empId).get();
	}
	@PatchMapping("/updateEmployee")
	public ResponseEntity<Employee> updateEmployee(@RequestBody Employee employeeDetails){
		Employee employeeFromDB = employeeRepo.findById(employeeDetails.getEmpId())
				.orElseThrow();
		System.out.println(employeeFromDB);
		if(employeeDetails.getEmpName() != null) {
			employeeFromDB.setEmpName(employeeDetails.getEmpName());
		}
		if(employeeDetails.getEmail() != null) {
			employeeFromDB.setEmail(employeeDetails.getEmail());
		}
		if(employeeDetails.getDesignation() != null) {
			employeeFromDB.setDesignation(employeeDetails.getDesignation());
		}
		if(employeeDetails.getSalary() != null) {
			employeeFromDB.setSalary(employeeDetails.getSalary());
		}
		Employee updatedEmployee = employeeRepo.save(employeeFromDB);
		System.out.println(employeeDetails);
		System.out.println(updatedEmployee);
		return ResponseEntity.ok(updatedEmployee);
	}

}
