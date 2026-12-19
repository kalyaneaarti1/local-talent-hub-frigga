# Local Talent Hub

A full-stack MERN (MongoDB, Express.js, React, Node.js) web application for discovering and booking local talent artists.

## Code0 AI-Assisted Development

This project was analyzed and refined using **CodeZero (Code0)** in VS Code as part of an AI-assisted engineering workflow.

### Analysis Findings
- Identified missing backend input validation and structured error responses.
- Flagged the absence of centralized error-handling middleware and malformed JSON body handling.
- Noted opportunities to strengthen MongoDB/Mongoose schema enforcement and API reliability.

### Improvements Implemented
1. **Malformed JSON Body Handler:** Added middleware to catch invalid JSON payloads and return structured `400 Bad Request` JSON responses.
2. **Centralized Error-Handling Middleware:** Implemented a global Express error handler covering Mongoose `ValidationError` (`400`), `CastError` (`400`), duplicate key errors (`11000` → `400`), and fallback `500 Internal Server Error` responses.
3. **404 & Health Check Routes:** Added a clean `GET /` health check endpoint and a catch-all `404 Route Not Found` JSON handler.
4. **Payload Limit:** Added `{ limit: '10mb' }` to `express.json()` for safer request parsing.
