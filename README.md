# Task 7 - Advanced API Usage and External API Integration

This project demonstrates:

- A REST-style backend API built with Express
- External API integration through a server-side proxy
- Rate limiting to protect the API from overuse
- Centralized error handling
- A React frontend with a simple black theme

## Step by Step

### 1. Install backend dependencies

Go to `backend` and run:

```bash
npm install
```

### 2. Install frontend dependencies

Go to `frontend` and run:

```bash
npm install
```

### 3. Build the React app

From `frontend`, run:

```bash
npm run build
```

### 4. Start the server

From `backend`, run:

```bash
npm run dev
```

The app will run at `http://localhost:5000`.
Open that URL in your browser. Do not open `frontend/index.html` directly from the file system.

### 5. Try the API flow

- Enter a city name
- The React frontend calls your own server at `/api/weather`
- The server calls Open-Meteo behind the scenes
- The server returns structured weather data to the frontend

There is also a second external API route at `/api/advice` that pulls a public
tip from a third-party service.

### 5. Try the rate limit

The API is limited to 20 requests per minute per IP address.
If you exceed that, the server returns a friendly error message.

## OAuth note

OAuth is not required for this demo because the app uses public APIs that do not need user login.
In a real production app, OAuth would be used when:

- A user must sign in with a third-party service
- Your app needs delegated access to protected user data
- You want to avoid storing user passwords

## Files to focus on

- `backend/server.js`
- `backend/routes/apiRoutes.js`
- `backend/controllers/apiController.js`
- `backend/services/externalApiService.js`
- `backend/middleware/rateLimiter.js`
- `backend/middleware/errorHandler.js`
- `frontend/index.html`
- `frontend/src/main.jsx`
- `frontend/src/App.jsx`
- `frontend/src/styles.css`
