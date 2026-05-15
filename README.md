# SAST SQL Injection Demo

Small TypeScript app with **intentional** SQL injection vulnerabilities for static analysis (SAST) demos.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Vulnerable endpoints

| Endpoint | Issue |
|----------|--------|
| `POST /login` | Username/password concatenated into SQL |
| `GET /users/search?q=` | Search term concatenated into `LIKE` clause |

## Try an injection

```bash
# Auth bypass (comment out password check)
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"'\'' OR '\''1'\''='\''1'\'' --","password":"x"}'

# Search returns all users
curl "http://localhost:3000/users/search?q=' OR '1'='1"
```

## What SAST should find

- User-controlled data (`req.body`, `req.query`) flowing into SQL strings
- No prepared statements / parameter binding for those queries

**Do not deploy this app.** For local demos and scanner evaluation only.
