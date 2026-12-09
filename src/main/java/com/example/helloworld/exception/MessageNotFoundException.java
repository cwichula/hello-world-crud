package com.example.helloworld.exception;

/**
 * Wyjątek rzucany, gdy wiadomość o podanym id nie istnieje.
 */
public class MessageNotFoundException extends RuntimeException {

    public MessageNotFoundException(Long id) {
        super("Nie znaleziono wiadomości o id: " + id);
    }
}
