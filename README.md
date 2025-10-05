# Kafka Auth Microservice

A NestJS-based microservice that demonstrates Kafka integration for user authentication and lookup functionality. This project serves as a learning exercise to understand how to build microservices with Apache Kafka using NestJS.

## 🚀 Features

- **Kafka Integration**: Uses Kafka as the message transport layer
- **Microservice Architecture**: Built with NestJS microservices
- **User Lookup Service**: Provides user authentication/lookup functionality
- **TypeScript**: Fully typed with TypeScript for better development experience
- **Message Patterns**: Implements Kafka message patterns for communication

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) (or npm/yarn)
- [Apache Kafka](https://kafka.apache.org/) (running on localhost:9092)
- [Docker](https://www.docker.com/) (optional, for running Kafka)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd auth
```

2. Install dependencies:
```bash
pnpm install
```

## 🏃‍♂️ Running the Application

### Option 1: Using Docker (Recommended)

1. Start Kafka using Docker Compose:
```bash
# Create a docker-compose.yml file with Kafka and Zookeeper
docker-compose up -d
```

2. Run the microservice:
```bash
# Development mode
pnpm run start:dev

# Production mode
pnpm run build
pnpm run start:prod
```

### Option 2: Local Kafka Installation

1. Start Kafka locally (make sure it's running on localhost:9092)

2. Run the microservice:
```bash
pnpm run start:dev
```

## 📡 Kafka Configuration

The microservice is configured to connect to Kafka with the following settings:

- **Broker**: `localhost:9092`
- **Consumer Group**: `auth-consumer`
- **Message Pattern**: `get_user`

## 🔧 API Usage

### Message Pattern: `get_user`

Send a message to the `get_user` pattern with the following payload:

```json
{
  "userId": "123"
}
```

**Response**: Returns the user ID or "User not found" if the user doesn't exist.

### Example with Kafka Producer

```javascript
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'auth-producer',
  brokers: ['localhost:9092'],
});

const producer = kafka.producer();

async function sendGetUserRequest() {
  await producer.connect();
  
  await producer.send({
    topic: 'get_user',
    messages: [{
      key: 'user-request',
      value: JSON.stringify({ userId: '123' }),
    }],
  });
  
  await producer.disconnect();
}
```

## 🏗️ Project Structure

```
src/
├── app.controller.ts      # Main controller handling Kafka messages
├── app.service.ts         # Business logic for user operations
├── app.module.ts          # Application module configuration
├── main.ts               # Application bootstrap
└── dtos/
    └── get-user-request.dto.ts  # Data transfer object for user requests
```

## 🧪 Testing

Run the test suite:

```bash
# Unit tests
pnpm run test

# E2E tests
pnpm run test:e2e

# Test coverage
pnpm run test:cov
```

## 📝 Available Scripts

- `pnpm run build` - Build the application
- `pnpm run start` - Start the application
- `pnpm run start:dev` - Start in development mode with hot reload
- `pnpm run start:debug` - Start in debug mode
- `pnpm run start:prod` - Start in production mode
- `pnpm run lint` - Run ESLint
- `pnpm run format` - Format code with Prettier
- `pnpm run test` - Run unit tests
- `pnpm run test:e2e` - Run end-to-end tests

## 🔍 Key Learning Points

This project demonstrates:

1. **Kafka Integration**: How to integrate Apache Kafka with NestJS microservices
2. **Message Patterns**: Using `@MessagePattern` decorator for handling Kafka messages
3. **Microservice Architecture**: Building scalable microservices with NestJS
4. **TypeScript DTOs**: Using Data Transfer Objects for type safety
5. **Consumer Groups**: Kafka consumer group configuration for message processing

## 🐛 Troubleshooting

### Common Issues

1. **Kafka Connection Failed**: Ensure Kafka is running on localhost:9092
2. **Consumer Group Issues**: Check if the consumer group is properly configured
3. **Message Not Received**: Verify the message pattern matches exactly

### Debug Mode

Run the application in debug mode to see detailed logs:

```bash
pnpm run start:debug
```

## 📚 Additional Resources

- [NestJS Microservices Documentation](https://docs.nestjs.com/microservices/basics)
- [KafkaJS Documentation](https://kafka.js.org/)
- [Apache Kafka Documentation](https://kafka.apache.org/documentation/)

## 🤝 Contributing

This is a learning project. Feel free to experiment and modify the code to understand different Kafka concepts!

## 📄 License

This project is for educational purposes.
