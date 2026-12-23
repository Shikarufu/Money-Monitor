package com.project.Money_Monitor.service;

import com.project.Money_Monitor.entity.moneyEntry;

import java.math.BigDecimal;
import java.util.List;

public record monthSummaryResponse(String monthKey, BigDecimal total, List<moneyEntry> entries) {
}
