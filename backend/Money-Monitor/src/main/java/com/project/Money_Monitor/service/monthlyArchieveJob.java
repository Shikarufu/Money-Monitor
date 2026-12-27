package com.project.Money_Monitor.service;

import com.project.Money_Monitor.entity.*;
import com.project.Money_Monitor.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import tools.jackson.databind.ObjectMapper;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;

@Service
public class monthlyArchieveJob {

    @Autowired
    userRepository userRepository;

    private final moneyEntryRepository entryRepo;
    private final monthlyArchievedRepository archiveRepo;
    private final ObjectMapper objectMapper;
    private final Path archiveDir;

    public monthlyArchieveJob(
            moneyEntryRepository entryRepo,
            monthlyArchievedRepository archiveRepo,
            ObjectMapper objectMapper,
            @Value("${app.archive.dir:./archives}") String archiveDir
    ) {
        this.entryRepo = entryRepo;
        this.archiveRepo = archiveRepo;
        this.objectMapper = objectMapper;
        this.archiveDir = Path.of(archiveDir);
    }

    // Runs at 00:05 on day 1 of every month
    @Scheduled(cron = "0 5 0 1 * *")
    public void archivePreviousMonth() throws IOException {
        String lastMonthKey = YearMonth.now().minusMonths(1).toString();
        for(users users : userRepository.findAll()){
            archiveMonthIfNeeded(users.getId(),lastMonthKey);
        }
    }

    public void archiveMonthIfNeeded(Long userId,String monthKey) throws IOException {
        if (archiveRepo.existsById(monthKey)) {
            return; // already saved to one file
        }

        List<moneyEntry> entries = entryRepo.findByUserIdAndMonthKeyOrderByCreatedAtAsc(userId,monthKey);
        if (entries.isEmpty()) {
            return;
        }

        Files.createDirectories(archiveDir);
        Path file = archiveDir.resolve("money-monitor-" + monthKey + ".json");
        objectMapper.writerWithDefaultPrettyPrinter().writeValue(file.toFile(), entries);

        BigDecimal total = entryRepo.sumAmountByUserIdAndMonthKey(userId,monthKey);

        monthlyArchieve record = new monthlyArchieve();
        record.setMonthKey(monthKey);
        record.setFilePath(file.toString());
        record.setTotalAmount(total);
        record.setEntryCount(entries.size());
        record.setArchievedAt(LocalDateTime.now());
        archiveRepo.save(record);
    }
}