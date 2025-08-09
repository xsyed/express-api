# Express API

A RESTful API built with Node.js and Express with full CRUD operations.

## Features

- RESTful API with GET, POST, PUT, DELETE routes
- Production-grade folder structure
- Error handling middleware
- Request validation
- In-memory data store (no database required)
- Logging utility
- Environment configuration
- Tests with Jest and Supertest

## Project Structure

```
express-api/
├── src/                  # Source files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Data models
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── utils/            # Utility functions
│   ├── app.js            # Express app setup
│   └── index.js          # Entry point
├── tests/                # Test files
├── .env                  # Environment variables
└── package.json          # Project metadata and dependencies
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository or download the source code
2. Navigate to the project directory
3. Install dependencies

```bash
npm install
```

### Running the Application

#### Development mode

```bash
npm run dev
```

#### Production mode

```bash
npm start
```

### Running Tests

```bash
npm test
```

## API Endpoints

| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| GET    | /api             | API information      |
| GET    | /api/items       | Get all items        |
| GET    | /api/items/:id   | Get a specific item  |
| POST   | /api/items       | Create a new item    |
| PUT    | /api/items/:id   | Update an item       |
| DELETE | /api/items/:id   | Delete an item       |
| GET    | /health          | Health check         |

## Request and Response Examples

### GET /api/items

**Response**

```json
[
  {
    "id": "1",
    "name": "Item 1",
    "description": "This is item 1",
    "createdAt": "2023-04-01T12:00:00.000Z"
  },
  {
    "id": "2",
    "name": "Item 2",
    "description": "This is item 2",
    "createdAt": "2023-04-01T12:30:00.000Z"
  }
]
```

### POST /api/items

**Request**

```json
{
  "name": "New Item",
  "description": "This is a new item"
}
```

**Response**

```json
{
  "id": "123456789",
  "name": "New Item",
  "description": "This is a new item",
  "createdAt": "2023-04-01T14:00:00.000Z"
}
```

## Docker Setup

### Prerequisites
- Docker and Docker Compose installed on your machine

### Building and Running with Docker

1. Build and start the container:
```bash
docker-compose up -d
```

2. Stop the container:
```bash
docker-compose down
```

### Development with Docker

For development with hot-reload:
```bash
docker-compose -f docker-compose.dev.yml up -d
```
To Stop:
```bash
docker-compose -f docker-compose.dev.yml down
```

## License

This project is licensed under the ISC License.
