import express, { Request, Response } from "express";
import db from "./db";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Intentionally vulnerable login endpoint for SAST demos.
 * User input is concatenated directly into the SQL query.
 */
app.post("/login", (req: Request, res: Response) => {
  const username = String(req.body.username ?? "");
  const password = String(req.body.password ?? "");

  // SAST should flag: unsanitized user input in SQL string
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  try {
    const user = db.prepare(query).get();

    if (user) {
      res.json({ success: true, message: "Login successful", user });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: String(err) });
  }
});

/**
 * Intentionally vulnerable search endpoint.
 * Query parameter is interpolated into SQL without parameterization.
 */
app.get("/users/search", (req: Request, res: Response) => {
  const q = String(req.query.q ?? "");

  const query = "SELECT id, username FROM users WHERE username LIKE '%" + q + "%'";

  const rows = db.prepare(query).all();
  res.json({ results: rows });
});

app.get("/", (_req: Request, res: Response) => {
  res.type("html").send(`
    <h1>SAST SQL Injection Demo</h1>
    <p>Intentionally vulnerable endpoints:</p>
    <ul>
      <li><code>POST /login</code> — JSON body: username, password</li>
      <li><code>GET /users/search?q=</code> — search by username</li>
    </ul>
    <p>Example injection (login): <code>' OR '1'='1</code> as username</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Demo app running at http://localhost:${PORT}`);
});
