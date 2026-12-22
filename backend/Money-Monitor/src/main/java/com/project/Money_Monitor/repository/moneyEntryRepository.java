package com.project.Money_Monitor.repository;


import com.project.Money_Monitor.entity.moneyEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface moneyEntryRepository extends JpaRepository<moneyEntry,Long> {
    List<moneyEntry> findByMonthKeyOrderByCreatedAtDesc(String monthKey);

    BigDecimal sumAmountByMonthKey(@Param("month_key") String monthKey);
}
