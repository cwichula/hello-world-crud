package com.example.helloworld.repository;

import com.example.helloworld.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Warstwa: REPOSITORY (dostęp do danych).
 * Spring Data JPA generuje implementację automatycznie.
 */
@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
}
