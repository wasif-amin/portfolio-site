const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: {
          rejectUnauthorized: false,
        },
      }
    : {
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT,
      }
);

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5001;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://portfolio-site-six-sigma-72.vercel.app",
      "https://wasif-amin.com",
      "https://www.wasif-amin.com",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

function verifyAdmin(req, res, next) {
  const token = req.cookies.adminToken;
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(403).json({ error: "Invalid or expired token" });
  }
}

app.get("/api/projects", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error fetching projects" });
  }
});
app.post("/api/add-project", async (req, res) => {
  try {
    const { title, image_url, description, github_link, loom_link } = req.body;

    const newProject = await pool.query(
      "INSERT INTO projects (title, image_url, description, github_link, loom_link) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [title, image_url, description, github_link, loom_link]
    );

    res.status(201).json(newProject.rows[0]);
  } catch (err) {
    console.error("Error adding project:", err.message);
    res.status(500).json({ error: "Server error while adding project" });
  }
});
app.post("/api/login", async (req, res) => {
  try {
    const { password } = req.body;
    const isMatch = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("adminToken", token, {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production",
    });
    res.json({ message: "Logged in successfully" });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: "Server error during login" });
  }
});
app.post("/api/logout", (req, res) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ message: "Logged out" });
});

app.get("/api/check-auth", verifyAdmin, (req, res) => {
  res.json({ isAdmin: true });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
