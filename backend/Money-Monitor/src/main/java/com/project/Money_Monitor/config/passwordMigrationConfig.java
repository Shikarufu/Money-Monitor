package com.project.Money_Monitor.config;

import com.project.Money_Monitor.entity.users;
import com.project.Money_Monitor.repository.userRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Configuration
public class passwordMigrationConfig {
    @Bean
    public CommandLineRunner migratePlainPassword(userRepository ur, PasswordEncoder pe){
        final int[] count = {0};
        return args -> {
            List<users> allUsers=ur.findAll();

//            for each
            for(users u:allUsers){

                String currentPw=u.getPassword();

                if((currentPw != null)
                    &&
                    (!currentPw.startsWith("$2a$"))
                    &&
                    (!currentPw.startsWith("$2b$"))
                    &&
                    (!currentPw.startsWith("$2y$")))
                {
                    u.setPassword(pe.encode(currentPw));
                    ur.save(u);
                    count[0]++;
                }
            }
            if(count[0] == 0){
                System.out.println("Everything is already encrypted");
            }
            else{
                System.out.println(count[0] +" users has success encrypted there password!");
            }
        };
    }
}
