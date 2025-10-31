# Hospital Management System (Simple Full-stack Example)

**Stack**
- Frontend: HTML, CSS, JavaScript (fetch API)
- Backend: Node.js + Express
- Database: MySQL

This is a minimal, responsive, modern-looking hospital patient management UI that supports:
- View patients (list)
- Add a patient (name, age, gender, phone, ailment)
- Delete a patient (single)

Everything updates on-screen using fetch (no page reload).

---

## Quick install (Linux / macOS / Windows with WSL recommended)

1. Install MySQL and create database & table:
   - Start MySQL server.
   - Run the SQL in `db.sql` (example below):
     ```sql
     -- create database and table
     CREATE DATABASE hospital_db;
     USE hospital_db;
     CREATE TABLE patients (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       age INT,
       gender VARCHAR(20),
       phone VARCHAR(30),
       ailment VARCHAR(255),
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     );
     ```

   Or run:
   ```
   mysql -u root -p < db.sql
   ```

2. Install Node.js (v16+) and npm.

3. Configure DB connection:
   - Copy `.env.example` to `.env` and set DB_HOST, DB_USER, DB_PASSWORD, DB_NAME if needed.

4. Install Node dependencies:
   ```
   npm install
   ```

5. Start server:
   ```
   npm start
   ```

6. Open UI:
   - Visit `http://localhost:3000` in your browser.

---

## Files included
- `server.js` - Express server + API endpoints
- `package.json` - Node project file
- `db.sql` - SQL to create database and `patients` table
- `public/` - front-end files (index.html, styles.css, app.js)

If you want extended features (update patient, authentication, file uploads), tell me and I can add them.

