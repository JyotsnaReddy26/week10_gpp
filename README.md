# Event-Driven Microservice

This project implements a core event-driven microservice using Node.js, Express, and Apache Kafka. It demonstrates the Producer-Consumer pattern, creating events via an API, publishing them to Kafka, consuming them, and storing them with idempotency checks.

## Architecture
- **API (Producer)**: Exposes `POST /events/generate` to create events. Publishes events to `user-activity-events` topic.
- **Kafka**: Message broker handling the event stream.
- **Consumer**: Subscribes to `user-activity-events`, processes messages, logs them, and stores them in an in-memory store.
- **Idempotency**: Ensures duplicate events (same `eventId`) are not processed twice.
- **API (Query)**: Exposes `GET /events/processed` to retrieve stored events.

## Prerequisites
- Docker & Docker Compose
- Node.js (for local development/testing)

## Setup & Running

1. **Clone the repository** (if applicable)
2. **Start the environment**:
   ```bash
   docker-compose up --build
   ```
   This starts Zookeeper, Kafka, and the App Service.

3. **Verify Services**:
   - App: `http://localhost:3000`
   - Health Check: `http://localhost:3000/health`

## API Endpoints

### Generate Event
- **URL**: `/events/generate`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "userId": "user123",
    "eventType": "LOGIN",
    "payload": { "device": "mobile" }
  }
  ```
- **Response**: `201 Created`
  ```json
  { "eventId": "uuid-..." }
  ```

### Get Processed Events
- **URL**: `/events/processed`
- **Method**: `GET`
- **Response**: `200 OK`
  ```json
  [
    {
      "eventId": "...",
      "userId": "user123",
      "eventType": "LOGIN",
      "timestamp": "...",
      "payload": { ... }
    }
  ]
  ```

## Running Tests

To run unit and integration tests:

1. Install dependencies (if not in container):
   ```bash
   npm install
   ```
2. Run tests:
   ```bash
   npm test
   ```
   or via Docker:
   ```bash
   docker-compose exec app-service npm test
   ```

## Directory Structure
- `src/`: Source code
  - `config/`: Kafka configuration
  - `controllers/`: API request handlers
  - `services/`: Kafka producer and consumer logic
  - `store/`: In-memory data store
  - `routes/`: API routes
- `tests/`: Unit and Integration tests
