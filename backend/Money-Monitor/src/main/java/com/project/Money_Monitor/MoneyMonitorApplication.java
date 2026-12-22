package com.project.Money_Monitor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class MoneyMonitorApplication {

	public static void main(String[] args) {
		SpringApplication.run(MoneyMonitorApplication.class, args);
	}

}
