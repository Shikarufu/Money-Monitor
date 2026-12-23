package com.project.Money_Monitor.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "money_achieve")
public class monthlyArchieve {
    @Id
    private String monthKey;
    private String filePath;
    private BigDecimal totalAmount;
    private Integer entryCount;
    private LocalDateTime archievedAt;

    public monthlyArchieve(){

    }

    public String getMonthKey() {
        return monthKey;
    }

    public void setMonthKey(String monthKey) {
        this.monthKey = monthKey;
    }

    public String getFilePath() {
        return filePath;
    }

    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public Integer getEntryCount() {
        return entryCount;
    }

    public void setEntryCount(Integer entryCount) {
        this.entryCount = entryCount;
    }

    public LocalDateTime getArchievedAt() {
        return archievedAt;
    }

    public void setArchievedAt(LocalDateTime archievedAt) {
        this.archievedAt = archievedAt;
    }
}
