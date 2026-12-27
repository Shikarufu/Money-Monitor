package com.project.Money_Monitor.service;

import com.project.Money_Monitor.entity.moneyEntry;
import com.project.Money_Monitor.repository.moneyEntryRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.Year;
import java.time.YearMonth;
import java.util.List;

@Service
public class moneyService {
    private moneyEntryRepository moneyEntryRepository;
    public moneyService(moneyEntryRepository moneyEntryRepository){
        this.moneyEntryRepository=moneyEntryRepository;
    }
    public moneyEntry addEntry(Long userId,BigDecimal amount){
        if((amount == null) || (amount.compareTo(BigDecimal.ZERO) <= 0)){
            throw new IllegalArgumentException("Amount must be greater than zero");
        }

        LocalDateTime now = LocalDateTime.now();
        moneyEntry entry=new moneyEntry();
        entry.setUserId(userId);
        entry.setAmount(amount);
        entry.setCreated_at(now);
        entry.setMonth_key(YearMonth.from(now).toString());

        return moneyEntryRepository.save(entry);
    }
//    period either this or last
    public monthSummaryResponse getPeriod(Long userId,String period){
        YearMonth now = YearMonth.now();
        YearMonth target="last".equalsIgnoreCase(period) ? now.minusMonths(1) : now;
        String key=target.toString();
        List<moneyEntry> entries=moneyEntryRepository.findByUserIdAndMonthKeyOrderByCreatedAtAsc(userId,key);
        BigDecimal total=moneyEntryRepository.sumAmountByUserIdAndMonthKey(userId,key);

        return new monthSummaryResponse(key,total,entries);
    }
}
