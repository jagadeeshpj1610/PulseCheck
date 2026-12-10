# PulseCheck

PulseCheck is a full-stack API monitoring platform that tracks API availability, response times, uptime, and downtime incidents.

## Features

- JWT-based authentication and authorization
- API monitor management
- Automated health checks
- Concurrent monitoring scheduler
- Automatic incident detection and resolution
- Uptime and response time analytics
- Monitoring and incident history

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Recharts
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL
- **Authentication:** JWT, bcrypt

## Getting Started

### Clone the repository

```bash
git clone https://github.com/jagadeeshpj1610/PulseCheck.git
cd PulseCheck
```

### Backend

```bash
cd server
npm install
npm run dev
```

Configure the `.env` file and execute the SQL migrations in `server/db/` before starting the backend.

### Frontend

```bash
cd client
npm install
npm run dev
```

Configure the frontend environment variables to connect to the backend.

## Project Status

PulseCheck is a personal portfolio project built to demonstrate software engineering skills. All core functionalities are implemented.

## Author

Jagadeesh — [GitHub](https://github.com/jagadeeshpj1610)