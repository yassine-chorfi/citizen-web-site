import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "node:path";

dotenv.config();

const {
  DB_HOST = "localhost",
  DB_PORT = "3306",
  DB_USER = "root",
  DB_PASSWORD = "",
  DB_NAME = "cahier_sante_maroc",
  JWT_SECRET = "change-me",
  JWT_EXPIRES_IN = "7d",
  CORS_ORIGIN = "*",
  PORT = "4000",
  UPLOADS_DIR = "./uploads",
  COOKIE_SECURE = "false",
  DB_QUERY_TIMEOUT_MS = "10000",
} = process.env;

const AUTH_COOKIE = "csm_session";

const pool = mysql.createPool({
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  connectTimeout: 5000,
  waitForConnections: true,
  connectionLimit: 10,
});

const app = express();
app.use(cors({
  origin: CORS_ORIGIN === "*" ? true : CORS_ORIGIN.split(",").map((origin) => origin.trim()),
  credentials: true,
}));
app.use(express.json());
app.use("/uploads", express.static(path.resolve(UPLOADS_DIR)));

function query(sql, values = []) {
  const timeoutMs = Number(DB_QUERY_TIMEOUT_MS);
  return Promise.race([
    pool.query({ sql, timeout: timeoutMs }, values),
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error(`Database query timed out after ${timeoutMs}ms`)), timeoutMs);
    }),
  ]);
}

function asyncRoute(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

function signToken(citizen) {
  return jwt.sign({ citizen_id: citizen.id, cin: citizen.cin }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "")
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const index = part.indexOf("=");
        return index === -1
          ? [part, ""]
          : [part.slice(0, index), decodeURIComponent(part.slice(index + 1))];
      }),
  );
}

function setAuthCookie(res, token) {
  res.cookie(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: COOKIE_SECURE === "true",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookie(res) {
  res.clearCookie(AUTH_COOKIE, {
    httpOnly: true,
    secure: COOKIE_SECURE === "true",
    sameSite: "lax",
    path: "/",
  });
}

function auth(req, res, next) {
  const token = parseCookies(req)[AUTH_COOKIE];
  if (!token) return res.status(401).json({ message: "Non authentifie" });

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    clearAuthCookie(res);
    return res.status(401).json({ message: "Session expiree" });
  }
}

async function logAccess(citizen_id, action, req) {
  try {
    await query(
      `INSERT INTO access_logs (citizen_id, action, ip_address, user_agent, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [citizen_id, action, req.ip, req.headers["user-agent"] || null],
    );
  } catch (error) {
    console.warn("access_logs insert failed:", error.message);
  }
}

function publicCitizen(c) {
  return {
    id: c.id,
    first_name: c.first_name,
    last_name: c.last_name,
    full_name: c.full_name || [c.first_name, c.last_name].filter(Boolean).join(" "),
    birth_date: c.birth_date || c.date_of_birth,
    date_of_birth: c.date_of_birth || c.birth_date,
    gender: c.gender,
    cin: c.cin,
    email: c.email,
    phone: c.phone,
    address: c.address,
    health_identifier: c.health_identifier || c.health_record_number,
    health_record_number: c.health_record_number || c.health_identifier,
    birth_place: c.birth_place,
    blood_type: c.blood_type,
    status: c.status,
  };
}

async function tableExists(table) {
  const [rows] = await query(
    `SELECT TABLE_NAME
     FROM INFORMATION_SCHEMA.TABLES
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?
     LIMIT 1`,
    [DB_NAME, table],
  );
  return rows.length > 0;
}

async function tableColumns(table) {
  const [rows] = await query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?
     ORDER BY ORDINAL_POSITION`,
    [DB_NAME, table],
  );
  return rows.map((row) => row.COLUMN_NAME);
}

function orderColumn(columns, preferred) {
  return preferred.find((column) => columns.includes(column)) || (columns.includes("id") ? "id" : columns[0]);
}

async function rowsForCitizen(table, citizenId, preferredOrder = ["created_at", "id"]) {
  if (!(await tableExists(table))) return [];
  const columns = await tableColumns(table);
  if (!columns.includes("citizen_id")) return [];
  const orderBy = orderColumn(columns, preferredOrder);
  const direction = orderBy === "id" ? "DESC" : "DESC";
  const [rows] = await query(
    `SELECT * FROM \`${table}\` WHERE citizen_id = ? ORDER BY \`${orderBy}\` ${direction}`,
    [citizenId],
  );
  return rows;
}

async function firstRowForCitizen(table, citizenId) {
  const rows = await rowsForCitizen(table, citizenId, ["id"]);
  return rows[0] || null;
}

async function allCitizenLinkedTables(citizenId) {
  const [tables] = await query(
    `SELECT TABLE_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = ? AND COLUMN_NAME = 'citizen_id'
     ORDER BY TABLE_NAME`,
    [DB_NAME],
  );

  const result = {};
  for (const { TABLE_NAME: table } of tables) {
    if (table === "access_logs") continue;
    result[table] = await rowsForCitizen(table, citizenId);
  }
  return result;
}

app.post("/api/citizen/login", asyncRoute(async (req, res) => {
  const { email, cin } = req.body || {};
  if (!email || !cin) return res.status(400).json({ message: "Email et CIN requis" });

  const [rows] = await query(
    `SELECT *
     FROM citizens
     WHERE LOWER(email) = LOWER(?) AND UPPER(cin) = UPPER(?)
     LIMIT 1`,
    [String(email).trim(), String(cin).trim()],
  );

  const citizen = rows[0];
  if (!citizen) return res.status(401).json({ message: "Identifiants invalides" });
  if (citizen.status && citizen.status !== "active") {
    return res.status(403).json({ message: "Compte inactif." });
  }

  setAuthCookie(res, signToken(citizen));
  await logAccess(citizen.id, "login", req);
  res.json({ citizen: publicCitizen(citizen) });
}));

app.post("/api/citizen/logout", auth, asyncRoute(async (req, res) => {
  await logAccess(req.user.citizen_id, "logout", req);
  clearAuthCookie(res);
  res.json({ ok: true });
}));

app.get("/api/citizen/me", auth, asyncRoute(async (req, res) => {
  const [rows] = await query(`SELECT * FROM citizens WHERE id = ? LIMIT 1`, [req.user.citizen_id]);
  if (!rows[0]) return res.status(404).json({ message: "Citoyen introuvable" });
  res.json({ citizen: publicCitizen(rows[0]) });
}));

app.get("/api/citizen/record", auth, asyncRoute(async (req, res) => {
  const id = req.user.citizen_id;
  const [[citizen]] = await query(`SELECT * FROM citizens WHERE id = ? LIMIT 1`, [id]);
  if (!citizen) return res.status(404).json({ message: "Citoyen introuvable" });

  const record = {
    citizen: publicCitizen(citizen),
    parents: await firstRowForCitizen("parents", id),
    basicHealth: await firstRowForCitizen("medical_basic_infos", id),
    medicalHistory: await rowsForCitizen("medical_histories", id),
    consultations: await rowsForCitizen("consultations", id, ["consultation_date", "created_at", "id"]),
    analyses: await rowsForCitizen("analyses", id, ["analysis_date", "created_at", "id"]),
    prescriptions: await rowsForCitizen("prescriptions", id, ["created_at", "id"]),
    vaccinations: await rowsForCitizen("vaccinations", id, ["vaccination_date", "created_at", "id"]),
    surgicalOperations: await rowsForCitizen("surgical_operations", id, ["operation_date", "created_at", "id"]),
    radiology: await rowsForCitizen("radiographies", id, ["created_at", "id"]),
    certificates: await rowsForCitizen("medical_certificates", id, ["certificate_date", "created_at", "id"]),
    documents: await rowsForCitizen("medical_documents", id, ["created_at", "id"]),
    deathInformation: await firstRowForCitizen("death_information", id),
    relatedTables: await allCitizenLinkedTables(id),
  };

  await logAccess(id, "view_complete_record", req);
  res.json(record);
}));

app.get("/api/citizen/dashboard", auth, asyncRoute(async (req, res) => {
  const id = req.user.citizen_id;
  const [[citizen]] = await query(`SELECT * FROM citizens WHERE id = ? LIMIT 1`, [id]);
  if (!citizen) return res.status(404).json({ message: "Citoyen introuvable" });

  const relatedTables = await allCitizenLinkedTables(id);
  const counts = Object.fromEntries(
    Object.entries(relatedTables).map(([table, rows]) => [table, rows.length]),
  );
  counts.consultations = counts.consultations || 0;
  counts.analyses = counts.analyses || 0;
  counts.prescriptions = counts.prescriptions || 0;
  counts.radiographies = counts.radiographies || 0;
  counts.vaccinations = counts.vaccinations || 0;
  counts.documents = counts.medical_documents || 0;
  const [accessLogs] = await query(
    `SELECT id, action, ip_address, user_agent, created_at
     FROM access_logs WHERE citizen_id = ? ORDER BY created_at DESC LIMIT 10`,
    [id],
  );

  await logAccess(id, "view_dashboard", req);
  res.json({
    citizen: publicCitizen(citizen),
    parents: await firstRowForCitizen("parents", id),
    basic: await firstRowForCitizen("medical_basic_infos", id),
    counts,
    accessLogs,
  });
}));

function listRoute(routePath, table, preferredOrder, action) {
  app.get(routePath, auth, asyncRoute(async (req, res) => {
    const data = await rowsForCitizen(table, req.user.citizen_id, preferredOrder);
    if (action) await logAccess(req.user.citizen_id, action, req);
    res.json({ data });
  }));
}

listRoute("/api/citizen/medical-basic", "medical_basic_infos", ["id"], "view_medical_basic");
listRoute("/api/citizen/consultations", "consultations", ["consultation_date", "created_at", "id"], "view_consultations");
listRoute("/api/citizen/analyses", "analyses", ["analysis_date", "created_at", "id"], "view_analyses");
listRoute("/api/citizen/prescriptions", "prescriptions", ["created_at", "id"], "view_prescriptions");
listRoute("/api/citizen/radiographies", "radiographies", ["created_at", "id"], "view_radiographies");
listRoute("/api/citizen/vaccinations", "vaccinations", ["vaccination_date", "created_at", "id"], "view_vaccinations");
listRoute("/api/citizen/documents", "medical_documents", ["created_at", "id"], "view_documents");

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Erreur serveur" });
});

app.listen(Number(PORT), () => console.log(`API Cahier de Sante Maroc - http://localhost:${PORT}`));
