# Lawyer Appointment System (LawMent)

A full-stack web application for booking appointments with lawyers. Built with **Node.js + Express + MongoDB**.

---

## Features

- **User Registration & Login** — JWT + bcrypt authentication
- **Forgot / Reset Password** — Email-based password recovery via Nodemailer
- **Book Appointments** — Choose a lawyer, pick a date/time, submit booking
- **Contact Form** — Users can send inquiries to the admin
- **Lawyer Directory** — Browse, search, and filter lawyers by specialization
- **Structured Logging** — Info, warning, error, and combined log files

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express 5 |
| Database | MongoDB (Mongoose) |
| Auth | JWT, bcryptjs |
| Email | Nodemailer (Gmail SMTP) |
| Logging | Winston |
| Frontend | HTML, Bootstrap 5, Font Awesome |

---

## Project Structure

```
LawyerAppointmentSystemcopy/
├── config/           # DB connection + Winston logger
├── controllers/      # Route logic (auth, appointments, contact, forgot password)
├── models/           # Mongoose schemas (User, Appointment, Contact)
├── routes/           # Express route definitions
├── pages/            # Frontend HTML pages
├── assets/           # CSS, images
├── logs/             # Auto-generated log files
├── scripts/          # Setup helpers
└── .env.example
```

---

## How to Run in Visual Studio Code (Windows)

This project is a **Node.js** app. Use **Visual Studio Code** (free) — not Visual Studio (.NET). Download VS Code: [https://code.visualstudio.com/](https://code.visualstudio.com/)

### 1. Install prerequisites

| Tool | Purpose | Install |
|------|---------|---------|
| **Node.js** (v20+) | Runs the server | [https://nodejs.org/](https://nodejs.org/) — choose LTS |
| **MongoDB** | Database | [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community) |
| **VS Code** | Editor + terminal | [https://code.visualstudio.com/](https://code.visualstudio.com/) |

After installing Node, open **PowerShell** and check:

```powershell
node -v
npm -v
```

Start MongoDB on Windows (pick one):

- **Services:** `Win + R` → `services.msc` → find **MongoDB Server** → Start  
- **Or** run `mongod` in a terminal if MongoDB is on your PATH  

Default database URL: `mongodb://127.0.0.1:27017/lawyerManagement`

### 2. Open the project in VS Code

1. Open **Visual Studio Code**
2. **File** → **Open Folder…**
3. Select the project folder: `LawyerAppointmentSystemcopy` (the folder that contains `package.json` and `server.js`)
4. If prompted, **Trust** the workspace

### 3. Configure environment (`.env`)

1. In VS Code’s Explorer, find `.env.example`
2. Copy it and rename the copy to `.env` (same folder as `package.json`)
   - Right-click `.env.example` → **Copy** → **Paste** → rename to `.env`
3. Open `.env` and set at least:
   - `MONGO_URI` — usually leave as `mongodb://127.0.0.1:27017/lawyerManagement`
   - `SESSION_SECRET` and `JWT_SECRET` — any long random strings
   - `EMAIL_USER` / `EMAIL_PASS` — only needed for forgot-password email (Gmail App Password)

### 4. Install dependencies (first time only)

1. **Terminal** → **New Terminal** (`Ctrl + `` ` ``)
2. Confirm the path is your project root (you should see `package.json` there)
3. Run:

```powershell
npm run setup
```

This installs packages and creates the `logs/` folder.

### 5. Start the server

In the VS Code terminal:

```powershell
npm start
```

For development (auto-restart when you save files):

```powershell
npm run dev
```

You should see the server listening on port **5000** (or whatever `PORT` is in `.env`).

### 6. Open the app in your browser

With the server running, go to:

| Page | URL |
|------|-----|
| Home | [http://localhost:5000](http://localhost:5000) |
| Login | [http://localhost:5000/pages/login.html](http://localhost:5000/pages/login.html) |
| Register | [http://localhost:5000/pages/register.html](http://localhost:5000/pages/register.html) |
| Book appointment | [http://localhost:5000/pages/bookappointment.html](http://localhost:5000/pages/bookappointment.html) |

Stop the server: focus the terminal and press **`Ctrl + C`**.

### 7. (Optional) Debug in VS Code

Create `.vscode/launch.json` in the project root:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Start server",
      "program": "${workspaceFolder}/server.js",
      "cwd": "${workspaceFolder}",
      "envFile": "${workspaceFolder}/.env"
    }
  ]
}
```

Then **Run and Debug** (`Ctrl + Shift + D`) → choose **Start server** → press **F5**.

### VS Code tips

- **Integrated terminal:** `` Ctrl + ` ``
- **Explorer:** `Ctrl + Shift + E`
- **Problems panel:** `Ctrl + Shift + M` (if something fails to start, check terminal output first)

---

## Quick Start (command line)

**Prerequisites:** Node.js 20+, MongoDB running locally on port `27017`

```bash
# 1. Copy .env.example to .env and fill in your values
cp .env.example .env

# 2. First-time setup (install deps + create logs folder)
npm run setup

# 3. Start the server
npm start

# Or with hot-reload during development
npm run dev
```

On **Windows PowerShell**, copy the env file with:

```powershell
Copy-Item .env.example .env
```

App runs at **http://localhost:5000**

---

## Scripts

| Command | What it does |
|---|---|
| `npm run setup` | Install dependencies and create `logs/` |
| `npm start` | Run the server |
| `npm run dev` | Run with nodemon (auto-restart on changes) |

---

## Environment Variables

Copy `.env.example` to `.env` before running:

| Variable | Description |
|---|---|
| `PORT` | App port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | Express session secret |
| `JWT_SECRET` | JWT signing secret |
| `EMAIL_USER` | Gmail address for sending emails |
| `EMAIL_PASS` | Gmail App Password (not your real password) |
| `NODE_ENV` | `development` or `production` |

---

## Logs

Logs are written to the `logs/` folder automatically:

| File | Content |
|---|---|
| `logs/info.log` | Successful operations (logins, bookings, etc.) |
| `logs/warning.log` | Warnings (missing fields, failed login attempts) |
| `logs/error.log` | Errors and exceptions |
| `logs/combined.log` | All log levels combined |

Logs rotate at 5MB per file, keeping up to 5 backups.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Login user |
| `POST` | `/auth/forgot-password` | Send password reset email |
| `POST` | `/auth/reset-password/:token` | Reset password with token |
| `POST` | `/api/appointments` | Book a new appointment |
| `POST` | `/api/contact/submit` | Submit contact form |

---

## Troubleshooting

**Port 5000 already in use:** Change `PORT` in `.env` to another port.

**MongoDB connection failed:**
- Ensure MongoDB is installed and running locally
- On Windows: check Services for `MongoDB` or run `mongod`
- Verify `MONGO_URI` in `.env` matches your instance (default: `mongodb://localhost:27017/lawyerManagement`)

**Email not sending:**
- Set `EMAIL_USER` and `EMAIL_PASS` correctly in `.env`
- Use a [Gmail App Password](https://myaccount.google.com/apppasswords), not your account password
