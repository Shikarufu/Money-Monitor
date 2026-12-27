package com.project.Money_Monitor.controller;

import com.project.Money_Monitor.repository.moneyEntryRepository;
import com.project.Money_Monitor.entity.moneyEntry;
import com.project.Money_Monitor.service.moneyService;
import com.project.Money_Monitor.service.monthSummaryResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/money")
@CrossOrigin("*")
public class moneyController {

    @Autowired
    moneyEntryRepository moneyEntryRepository;

    private final moneyService service;

    public moneyController(moneyService service){
        this.service=service;
    }

    public record  addMoneyRequest(BigDecimal amount){}

    @PostMapping("/addMoney/{userId}")
    public ResponseEntity<?> addMoney(@PathVariable Long userId,@RequestBody addMoneyRequest req){
        moneyEntry saved=service.addEntry(userId,req.amount);
        return ResponseEntity.ok().body(saved);
    }

    @GetMapping("/getMoney/{userId}")
    public monthSummaryResponse getMoney(@PathVariable Long userId,@RequestParam(defaultValue = "this") String period){
        return service.getPeriod(userId,period);
    }

//    for update and delete
    @GetMapping("{id}")
    public ResponseEntity<?> getAmountById(@PathVariable Long id){
        Optional<moneyEntry> money=moneyEntryRepository.findById(id);

        if(money.isEmpty()){
            return ResponseEntity.badRequest().body(Map.of("msg","Id not found"));
        }

        return ResponseEntity.ok(money.get());

    }



    @PutMapping("{id}")
    public ResponseEntity<?> updateAmount(@PathVariable Long id,@RequestBody moneyEntry me){
        Optional<moneyEntry> mE=moneyEntryRepository.findById(id);

        if(mE.isEmpty()){
            return ResponseEntity.badRequest().body(Map.of("msg","Id not found, can not update"));
        }

        moneyEntry thisIsObj=mE.get();
        if(me.getAmount() != null){
            thisIsObj.setAmount(me.getAmount());
        }

        moneyEntryRepository.save(thisIsObj);

        return ResponseEntity.ok().body(Map.of("msg","Updated successfully"));
    }

    @DeleteMapping("{id}")
    public ResponseEntity<?> deleteAmount(@PathVariable Long id){
        Optional<moneyEntry> money=moneyEntryRepository.findById(id);

        if(money.isEmpty()){
            return ResponseEntity.badRequest().body(Map.of("msg","Id not found, can not delete"));
        }

        moneyEntryRepository.deleteById(id);
        return ResponseEntity.ok().body(Map.of("msg","Deleted Successfully"));

    }
}
