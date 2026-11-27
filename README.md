# Cognify AI — Knowledge & Customer Support Platform

Cognify is an AI-powered knowledge and customer support platform that uses Retrieval-Augmented Generation (RAG) to provide contextual answers from uploaded knowledge-base documents.

Built with Java, Spring Boot, Spring AI, React, PostgreSQL, pgvector, and Ollama, Cognify allows users to interact with an AI assistant that retrieves relevant information from documents before generating responses.

## Overview

Traditional AI chatbots can generate answers based on their training data, which may not contain company-specific information. Cognify addresses this limitation by retrieving relevant information from a knowledge base and providing it as context to the AI model.

The platform is demonstrated using Nexora Technologies, a fictional smart home company with a sample product catalogue, installation guides, troubleshooting documentation, and customer support policies.

## Features

- **Retrieval-Augmented Generation (RAG):** Generates answers using relevant information retrieved from uploaded knowledge-base documents.
- **Document Processing:** Supports PDF uploads, text extraction, document chunking, and embedding generation.
- **Semantic Search:** Uses vector similarity search to retrieve relevant document chunks.
- **AI-Powered Conversations:** Maintains conversation context and chat history.
- **Query Rewriting:** Refines user queries to improve knowledge retrieval.
- **User Authentication:** Registration and login with JWT-based authentication.
- **Conversation Management:** Create, access, and manage chat conversations.
- **Knowledge Base Integration:** Upload documents to expand the AI assistant's knowledge.
- **Grounded Responses:** Designed to respond using retrieved knowledge and indicate when sufficient information is unavailable.
- **Markdown Responses:** Displays AI responses with formatted text, lists, and other Markdown elements.

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring AI
- Spring Security
- JWT Authentication
- Maven
- MySQL

### AI & Retrieval
- Ollama
- Llama 3.2 (3B)
- Nomic Embed Text
- Retrieval-Augmented Generation (RAG)
- Vector Embeddings
- PostgreSQL
- pgvector

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Markdown
- Remark GFM

## Architecture

```text
                 ┌──────────────────────┐
                 │     React Frontend   │
                 │   Authentication     │
                 │    Chat Interface    │
                 └──────────┬───────────┘
                            │ REST API
                            ▼
                 ┌──────────────────────┐
                 │   Spring Boot API    │
                 │                      │
                 │ Authentication       │
                 │ Conversation Mgmt    │
                 │ Document Processing  │
                 │ RAG Pipeline         │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │    Spring AI        │
                 │                     │
                 │ Query Rewriting     │
                 │ Embedding Generation│
                 │ Context Retrieval   │
                 │ AI Response         │
                 └──────┬───────┬──────┘
                        │       │
             ┌──────────▼──┐ ┌──▼────────────┐
             │ PostgreSQL  │ │    Ollama    │
             │  pgvector  │ │  LLM + Model │
             │ Knowledge  │ │  Embeddings  │
             └────────────┘ └───────────────┘
```

## How RAG Works

1. **Document Upload:** Users upload knowledge-base documents in PDF format.
2. **Text Extraction:** Text is extracted from the uploaded documents.
3. **Chunking:** Documents are divided into smaller text chunks for retrieval.
4. **Embedding Generation:** Each chunk is converted into a vector embedding using the embedding model.
5. **Vector Storage:** Embeddings and their associated content are stored in PostgreSQL with pgvector.
6. **User Query:** A user submits a question through the chat interface.
7. **Query Processing:** The query is processed and rewritten when necessary to improve retrieval.
8. **Semantic Retrieval:** Relevant document chunks are retrieved using vector similarity search.
9. **Contextual Generation:** Retrieved content is provided to the LLM as context.
10. **Response Generation:** The AI generates a response based on the retrieved knowledge.

## Project Structure

```text
Cognify/
│
├── cognify-ai/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/cognify_ai/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── controller/dto/
│   │   │   │   ├── entity/
│   │   │   │   ├── repository/
│   │   │   │   └── service/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── cognify-frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure the following are installed:

- Java 17 or later
- Maven
- Node.js and npm
- MySQL
- PostgreSQL with pgvector extension
- Ollama

### 1. Clone the Repository

```bash
git clone https://github.com/venkatesh-afk/Cognify-AI.git
cd Cognify-AI
```

### 2. Set Up Ollama

Install Ollama and download the required models:

```bash
ollama pull llama3.2:3b
ollama pull nomic-embed-text
```

Start Ollama before running the backend.

### 3. Configure Databases

Configure MySQL and PostgreSQL locally.

Ensure PostgreSQL has the pgvector extension enabled and the required database and tables are configured.

Update database configuration according to your local environment.

### 4. Configure Backend

Navigate to the backend directory:

```bash
cd cognify-ai
```

Configure the required environment variables:

```text
MYSQL_PASSWORD=
POSTGRES_PASSWORD=
JWT_SECRET=
```

Create your local configuration file using the configuration structure provided in the project.

Never commit credentials, secrets, or local configuration files.

### 5. Run the Backend

Using Maven:

```bash
mvn spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

### 6. Run the Frontend

Open a new terminal:

```bash
cd cognify-frontend
npm install
```

Create a local `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## Demo Environment

Cognify is demonstrated using **Nexora Technologies**, a fictional smart home company created to demonstrate AI-powered knowledge retrieval and customer support.

The sample knowledge base includes:

- Company profile
- Product catalogue
- Installation and setup guides
- Troubleshooting documentation
- Warranty and returns policy
- Customer support FAQs
- Connectivity and mobile application guides

All company, product, and policy information used in the demo is fictional and intended for demonstration purposes.

## Future Improvements

- Cloud deployment
- Automated testing
- Improved document management
- Knowledge base management interface
- Source references in AI responses
- Enhanced retrieval and evaluation
- Support for additional document formats

## Author

**Venkatesh Swamy**

Java Full Stack Developer | AI Application Development

- GitHub: [@venkatesh-afk](https://github.com/venkatesh-afk)
- Project Repository: [Cognify-AI](https://github.com/venkatesh-afk/Cognify-AI)

---

*Built as a hands-on project exploring AI integration, Retrieval-Augmented Generation, full-stack development, and semantic search.*
