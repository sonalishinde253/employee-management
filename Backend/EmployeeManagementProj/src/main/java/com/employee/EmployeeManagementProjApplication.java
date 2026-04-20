package com.employee;

import java.util.List;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;

import com.employee.entities.Employee;
import com.employee.repository.EmployeeRepository;

@SpringBootApplication
public class EmployeeManagementProjApplication {

	public static void main(String[] args) {
//		ConfigurableApplicationContext context = SpringApplication.run(EmployeeManagementProjApplication.class, args);
		SpringApplication.run(EmployeeManagementProjApplication.class, args);
//		EmployeeRepository repo= context.getBean(EmployeeRepository.class);
		
		
	}

}
