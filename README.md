# Checkpoint Deployment MERN App

This project is a complete MERN application prepared for deployment on Microsoft Azure App Service.

## What is included

- React frontend in `client`
- Node.js/Express backend in `server`
- MongoDB connection through Mongoose
- Environment variables for sensitive configuration
- Production React build output copied to `server/public`
- Azure-ready `npm start` command

## Local setup

1. Install dependencies:

```bash
npm run install-all
```

2. Create `server/.env`:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=5000
```

3. Run locally:

```bash
npm run dev
```

4. Build the React frontend for production:

```bash
npm run build
```

5. Start the production server:

```bash
npm start
```

The production app runs from the Express server and serves the React files from `server/public`.
