# City Services Backend API

A comprehensive backend API for managing city services including transportation, utilities, civic reporting, events, and AI-powered assistance.

## Features

- **User Authentication**: JWT-based authentication with secure password hashing
- **Transportation**: MBTA API integration for real-time transit information
- **Utilities**: Green Button API integration for utility usage tracking
- **Civic Reporting**: Open311 API integration for reporting city issues
- **Events**: Eventbrite API integration for city events
- **AI Assistant**: OpenAI integration for intelligent assistance

## Tech Stack

- **Runtime**: Node.js with ES Modules
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston
- **Validation**: Joi

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- API Keys for:
  - OpenAI
  - MBTA
  - Green Button
  - Open311
  - Eventbrite

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   cd backend
   npm install
   \`\`\`

3. Create a `.env` file based on `.env.example`:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. Update the `.env` file with your configuration

5. Start the server:
   \`\`\`bash

   # Development

   npm run dev

   # Production

   npm start
   \`\`\`

## API Endpoints

### Authentication

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)
- `PATCH /api/users/profile` - Update user profile (protected)
- `PATCH /api/users/change-password` - Change password (protected)

### Transportation

- `GET /api/transport/routes` - Get all routes
- `GET /api/transport/predictions/:stopId` - Get predictions for a stop
- `GET /api/transport/alerts` - Get service alerts
- `GET /api/transport/stops/:routeId` - Get stops for a route
- `POST /api/transport/favorites` - Save favorite route (protected)
- `GET /api/transport/favorites` - Get user favorites (protected)
- `DELETE /api/transport/favorites/:id` - Delete favorite (protected)

### Utilities

- `POST /api/utilities` - Add utility account (protected)
- `GET /api/utilities` - Get user utilities (protected)
- `GET /api/utilities/:id/usage` - Get usage data (protected)
- `GET /api/utilities/:id/billing` - Get billing data (protected)
- `PATCH /api/utilities/:id/alerts` - Update alerts (protected)
- `DELETE /api/utilities/:id` - Delete utility account (protected)

### Civic Reporting

- `POST /api/civic/reports` - Create report (protected)
- `GET /api/civic/reports` - Get user reports (protected)
- `GET /api/civic/reports/:id` - Get report details (protected)
- `PATCH /api/civic/reports/:id` - Update report (protected)
- `DELETE /api/civic/reports/:id` - Delete report (protected)
- `GET /api/civic/services` - Get service categories

### Events

- `GET /api/events/search` - Search events
- `GET /api/events/:eventId` - Get event details
- `POST /api/events/save` - Save event (protected)
- `GET /api/events/user/events` - Get user events (protected)
- `DELETE /api/events/:eventId/remove` - Remove from event (protected)

### AI Assistant

- `POST /api/ai/chat` - Chat with AI (protected)
- `POST /api/ai/analyze-civic` - Analyze civic issue (protected)
- `POST /api/ai/utility-insights` - Get utility insights (protected)

## Project Structure

\`\`\`
backend/
├── src/
│ ├── config/ # Configuration files
│ ├── controllers/ # Request handlers
│ ├── models/ # Database models
│ ├── routes/ # API routes
│ ├── services/ # External API integrations
│ ├── middleware/ # Custom middleware
│ ├── utils/ # Utility functions
│ ├── app.js # Express app setup
│ └── server.js # Server entry point
├── logs/ # Log files
├── .env.example # Environment variables template
├── .gitignore
├── package.json
└── README.md
\`\`\`

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Helmet for security headers
- CORS configuration
- Rate limiting
- Input validation with Joi
- Error handling middleware

## License

MIT
