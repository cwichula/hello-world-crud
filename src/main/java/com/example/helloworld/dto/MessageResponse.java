package com.example.helloworld.dto;

import com.example.helloworld.model.Message;

import java.time.LocalDateTime;

/**
 * DTO odpowiedzi zwracanej do frontendu.
 * Nie eksponujemy bezpośrednio encji JPA w API.
 */
public record MessageResponse(
        Long id,
        String content,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {

    public static MessageResponse from(Message message) {
        return new MessageResponse(
                message.getId(),
                message.getContent(),
                message.getCreatedAt(),
                message.getUpdatedAt()
        );
    }
}
