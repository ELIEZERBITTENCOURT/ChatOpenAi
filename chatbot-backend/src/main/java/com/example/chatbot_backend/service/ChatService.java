package com.example.chatbot_backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.List;

@Service
public class ChatService {

    private final WebClient webClient;

    @Value("${openai.model}")
    private String model;

    public ChatService(WebClient openAiWebClient) {
        this.webClient = openAiWebClient;
    }

    public Mono<String> generateReply(String userMessage) {
        ChatRequestBody body = new ChatRequestBody(model, List.of(new Message("user", userMessage)));
        return webClient.post()
            .uri("/chat/completions")
            .bodyValue(body)
            .retrieve()
            .bodyToMono(ChatResponseBody.class)
            .map(resp -> {
                if (resp.choices != null && !resp.choices.isEmpty()) {
                    return resp.choices.get(0).message.content;
                } else {
                    return "Não recebi resposta da IA.";
                }
            })
            .onErrorResume(e -> {
                e.printStackTrace();
                return Mono.just("⚠️ Erro ao conectar com a IA: " + e.getMessage());
            });
    }

    public static class ChatRequestBody {
        public String model;
        public List<Message> messages;

        public ChatRequestBody(String model, List<Message> messages) {
            this.model = model;
            this.messages = messages;
        }
    }

    public static class Message {
        public String role;
        public String content;

        public Message(String role, String content) {
            this.role = role;
            this.content = content;
        }
    }

    public static class ChatResponseBody {
        public List<Choice> choices;

        public static class Choice {
            public MessageWrapper message;
        }

        public static class MessageWrapper {
            public String role;
            public String content;
        }
    }
}
