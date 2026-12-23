package com.project.Money_Monitor.controller;

import com.project.Money_Monitor.entity.moneyEntry;
import com.project.Money_Monitor.service.moneyService;
import com.project.Money_Monitor.service.monthSummaryResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/money")
@CrossOrigin("*")
public class moneyController {
    private final moneyService service;

    public moneyController(moneyService service){
        this.service=service;
    }

    public record  addMoneyRequest(BigDecimal amount){}

    @PostMapping("/addMoney")
    public ResponseEntity<?> addMoney(@RequestBody addMoneyRequest req){
        moneyEntry saved=service.addEntry(req.amount);
        return ResponseEntity.ok().body(saved);
    }

    @GetMapping("/getMoney")
    public monthSummaryResponse getMoney(@RequestParam(defaultValue = "this") String period){
        return service.getPeriod(period);
    }
}
