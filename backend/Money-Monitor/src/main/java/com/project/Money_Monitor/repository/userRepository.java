package com.project.Money_Monitor.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.project.Money_Monitor.entity.users;

import java.util.Optional;

public interface userRepository extends JpaRepository<users,Long> {
    Optional<users> findByEmail(String item);

    boolean existsByNameIgnoreCase(String trim);
    boolean existsByEmailIgnoreCase(String trim);
    boolean existsByPasswordIgnoreCase(String trim);
}
