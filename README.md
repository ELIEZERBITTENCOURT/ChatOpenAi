# ChatOpenAi

Aplicação full stack de chatbot integrada à API da OpenAI, construída com Spring Boot (Java) no backend e React.js no frontend.

## Como Rodar o projeto localmente

1. Clonar o repositório
´´´bash
git clone https://github.com/ELIEZERBITTENCOURT/ChatOpenAi.git
cd ChatOpenAi
´´´
2. Configurar o Backend

´´´bash
cd chatbot-backend
´´´
3. Crie o arquivo .env:

´´´bash
openai.api.key=OPENAI_API_KEY
´´´
Substitua ${OPENAI_API_KEY} pela sua chave real da OpenAI.

4. Rodar o backend:

´´´bash
./mvnw spring-boot:run
´´´
O backend ficará disponível em: `http://localhost:8080`

5. Configurar o Frontend:

´´´bash
cd ../chatbot-frontend
´´´

6. Instalar dependências:

´´´bash
npm install
´´´

7. Iniciar frontend:

´´´bash
npm start
´´´
O frontend rodará em: `http://localhost:5173`

Exemplo de Uso

1. O usuário digita uma pergunta na interface.
2. O frontend envia a mensagem para o backend.
3. O backend chama a API da OpenAI via Spring AI.
4. A resposta é exibida na tela em tempo real.
