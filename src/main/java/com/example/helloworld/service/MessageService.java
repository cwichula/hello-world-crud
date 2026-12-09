package com.example.helloworld.service;

import com.example.helloworld.dto.MessageRequest;
import com.example.helloworld.dto.MessageResponse;
import com.example.helloworld.exception.MessageNotFoundException;
import com.example.helloworld.model.Message;
import com.example.helloworld.repository.MessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Warstwa: SERVICE (logika biznesowa).
 * Kontroler nie zna szczegółów persystencji - komunikuje się tylko przez serwis.
 */
@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findAll() {
        return messageRepository.findAll().stream()
                .map(MessageResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public MessageResponse findById(Long id) {
        return MessageResponse.from(getMessageOrThrow(id));
    }

    @Transactional
    public MessageResponse create(MessageRequest request) {
        Message message = new Message(request.content());
        return MessageResponse.from(messageRepository.save(message));
    }

    @Transactional
    public MessageResponse update(Long id, MessageRequest request) {
        Message message = getMessageOrThrow(id);
        message.setContent(request.content());
        return MessageResponse.from(messageRepository.save(message));
    }

    @Transactional
    public void delete(Long id) {
        if (!messageRepository.existsById(id)) {
            throw new MessageNotFoundException(id);
        }
        messageRepository.deleteById(id);
    }

    private Message getMessageOrThrow(Long id) {
        return messageRepository.findById(id)
                .orElseThrow(() -> new MessageNotFoundException(id));
    }
}
