package com.project.Money_Monitor.controller;

import com.project.Money_Monitor.entity.loginRequest;
import com.project.Money_Monitor.repository.userRepository;

import com.project.Money_Monitor.entity.users;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import javax.swing.text.html.Option;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class userController {
    @Autowired
    userRepository userRepository;
    @Autowired
    PasswordEncoder passwordEncoder;

//    email validation
    private boolean isValidEmail(String email){
        if((email == null) || (email.trim().isEmpty())){
            return false;
        }
        String emailFormat="^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$";
        return email.trim().matches(emailFormat);
    }

//    create user account
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody users user){
        if((user.getName() == null) || (user.getName().isBlank())){
            return ResponseEntity.badRequest().body(Map.of("msg","Name is require!"));
        }

        if((user.getEmail() == null) || (user.getEmail().isBlank())){
            return ResponseEntity.badRequest().body(Map.of("msg","Email is require!"));
        }

        if((user.getPassword() == null) || (user.getPassword().isBlank())){
            return ResponseEntity.badRequest().body(Map.of("msg","Password is require!"));
        }

        if(!isValidEmail(user.getEmail())){
            return ResponseEntity.badRequest().body(Map.of("msg","Email is invalid format"));
        }

        String name=user.getName();
        String email=user.getEmail();
        String pw=user.getPassword();
        if(userRepository.existsByNameIgnoreCase(user.getName().trim())){
            return ResponseEntity.badRequest().body(Map.of("msg","This name "+name+" is already exists"));
        }

        if(userRepository.existsByEmailIgnoreCase(user.getEmail().trim())){
            return ResponseEntity.badRequest().body(Map.of("msg","This email "+email+" is already exists"));
        }

        if(userRepository.existsByPasswordIgnoreCase(user.getPassword().trim())){
            return ResponseEntity.badRequest().body(Map.of("msg","This password "+pw+" is already exists"));
        }

        if(pw.length() < 8){
            return ResponseEntity.badRequest().body(Map.of("msg","Needs "+(8-pw.length())+" characters more"));
        }

        user.setPassword(passwordEncoder.encode(pw));

        userRepository.save(user);
        return ResponseEntity.ok().body(Map.of("msg","Sign up successful!"));
    }

//    fetch user data by id
    @GetMapping("{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id){
        Optional<users> user=userRepository.findById(id);

        if(user.isEmpty()){
            return ResponseEntity.badRequest().body(Map.of("msg","Data not found with this id "+id));
        }

        return ResponseEntity.ok(user.get());
    }

//    login section
    @PostMapping("/login")
    public ResponseEntity<?> logUserIn(@RequestBody loginRequest lr){
        Optional<users> user=userRepository.findByEmail(lr.getEmail());

        if((lr.getEmail() == null) || (lr.getEmail().isBlank())){
            return ResponseEntity.badRequest().body(Map.of("msg","Email is require"));
        }

        if((lr.getPassword() == null) || (lr.getPassword().isBlank())){
            return ResponseEntity.badRequest().body(Map.of("msg","Password is require"));
        }

        if(!isValidEmail(lr.getEmail())){
            return ResponseEntity.badRequest().body(Map.of("msg","Email is invalid format"));
        }

        if(user.isEmpty()){
            return ResponseEntity.status(404).body(Map.of("msg","Email not found"));
        }

//        if(!user.get().getPassword().equals(lr.getPassword())){
//            return ResponseEntity.status(401).body(Map.of("msg","Incorrect Password"));
//        }

        if(!passwordEncoder.matches(lr.getPassword(),user.get().getPassword())){
            return ResponseEntity.status(401).body(Map.of("msg","Incorrect Password"));
        }

        return ResponseEntity.ok(user.get());
    }

//    update detail
    @PutMapping("{id}")
    public ResponseEntity<?> updateProfile(@PathVariable Long id,@RequestBody users users){
        Optional<users> u=userRepository.findById(id);
        if(u.isEmpty()){
            return ResponseEntity.badRequest().body(Map.of("msg","Id not found!"));
        }

        users thisIsObj=u.get();
        if((users.getName() != null) && (!users.getName().isBlank())){
            thisIsObj.setName(users.getName());
        }

        if((users.getEmail() != null) && (!users.getEmail().isBlank())){
            thisIsObj.setEmail(users.getEmail());
        }

        userRepository.save(thisIsObj);
        return ResponseEntity.ok().body(Map.of("msg","Updated success"));
    }

}
