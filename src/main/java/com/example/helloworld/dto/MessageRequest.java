package com.example.helloworld.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTO dla danych wejściowych (tworzenie / aktualizacja wiadomości).
 * Oddziela API od encji JPA (clean code / dobra praktyka).
 */
public record MessageRequest(
        @NotBlank(message = "Treść wiadomości nie może być pusta")
        @Size(max = 255, message = "Treść wiadomości może mieć maksymalnie 255 znaków")
        String content
) {
}
