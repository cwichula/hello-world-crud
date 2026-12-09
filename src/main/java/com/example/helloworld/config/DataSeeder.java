package com.example.helloworld.config;

import com.example.helloworld.model.Message;
import com.example.helloworld.repository.MessageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

/**
 * Seed danych: przy pierwszym uruchomieniu (pusta baza) wstawia wpis "Hello World".
 * Dzięki temu aplikacja od razu wyświetla napis pobrany z bazy H2.
 */
@Component
public class DataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);
    private static final String DEFAULT_CONTENT = "Hello World";

    private final MessageRepository messageRepository;

    public DataSeeder(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (messageRepository.count() == 0) {
            messageRepository.save(new Message(DEFAULT_CONTENT));
            log.info("Baza była pusta - dodano domyślną wiadomość: '{}'", DEFAULT_CONTENT);
        }
    }
}
