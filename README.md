# Hussain Khan — Full-Stack Developer

Professional portfolio showcasing my software engineering projects, technical skills, experience, and professional journey.

## About

I'm a Full-Stack Developer with 4+ years of experience building modern web applications, backend systems, and AI-powered solutions.

## Tech Stack

- Frontend: React.js, JavaScript, React Router, Tailwind CSS, Vite
- Backend: Node.js, Express.js, Python, FastAPI
- Database: MongoDB, PostgreSQL
- Authentication: JWT
- Tools: Git, GitHub, Docker
- AI: LLMs, RAG, AI-powered applications

## Features

- Responsive portfolio design
- Projects and featured work
- Skills and experience sections
- Education and certifications
- Dark/light theme
- Admin authentication
- Dynamic content management
- MongoDB-backed content storage
- Image upload functionality
- Login attempt rate limiting

## Getting Started

### 1. Clone repository

```bash
git clone https://github.com/hussainkhan0909/hussain-portfolio.git
cd hussain-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and configure:

- `MONGODB_URI`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `JWT_SECRET`

Never commit your actual `.env` file.

### 4. Start frontend

```bash
npm run dev
```

### 5. Start backend

```bash
npm run dev:api
```

Backend runs locally on port 3001.

### 6. Production build

```bash
npm run build
```

## Security

- Environment-based secrets
- JWT authentication
- Protected content management endpoints
- Login attempt rate limiting
