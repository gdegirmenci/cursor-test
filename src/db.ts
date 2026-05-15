import Database from "better-sqlite3";

const db = new Database(":memory:");

db.exec(`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
  );

  INSERT INTO users (username, password) VALUES ('alice', 'secret123');
  INSERT INTO users (username, password) VALUES ('bob', 'hunter2');
`);

export default db;
