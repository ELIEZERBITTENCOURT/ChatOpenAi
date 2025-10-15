package com.example.chatbot_backend.dto;

import lombok.Setter;
import lombok.Getter;

@Getter
@Setter
public class ChatRequest {
    private String message;

    public ChatRequest() {
    }

    public ChatRequest(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
