# chatbot-backend

Backend Java com Springboot para chatbot — API leve para processar mensagens e integrar com provedores de IA (exemplo utilizado: OpenAI).

## Principais funcionalidades

- Endpoints REST para enviar/receber mensagens
- Integração com provedor de modelos (via variáveis de ambiente)

## Requisitos

- Java (21)
- API OpenAI

## Variáveis de ambiente

Crie um arquivo `.env` na raiz com as variáveis mínimas:

```bash
openai.api.key=YOUR_OPENAI_API_KEY
```

Ajuste conforme integrações presentes no projeto.

## Endpoints (exemplos)

- `POST /api/chat` — envia mensagem ao chatbot
