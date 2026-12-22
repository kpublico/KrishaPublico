# Master's Activities Module — MySQL Workbench Setup & ERD

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
  users ||--o{ activities : "creates"
  activity_categories ||--o{ activities : "classifies"
  activities ||--o{ activity_media : "contains"

  users {
    int user_id PK
    varchar username
    varchar email UK
    varchar password
    enum role "admin | viewer"
    timestamp created_at
  }

  activity_categories {
    int category_id PK
    varchar category_name UK
    text description
  }

  activities {
    int activity_id PK
    int category_id FK
    int user_id FK
    varchar title
    text description
    varchar subject_name
    date activity_date
    varchar external_link "nullable"
    enum status "draft | published"
    timestamp created_at
    timestamp updated_at
  }

  activity_media {
    int media_id PK
    int activity_id FK "ON DELETE CASCADE"
    varchar file_name
    varchar file_path
    varchar file_type
    enum media_type "image | document"
    timestamp uploaded_at
  }
```

### Relationship Summary
- **One `user` → Many `activities`** (`activities.user_id` → `users.user_id`)
- **One `activity_category` → Many `activities`** (`activities.category_id` → `activity_categories.category_id`)
- **One `activity` → Many `activity_media`** (`activity_media.activity_id` → `activities.activity_id`, `ON DELETE CASCADE`)
- Every activity must belong to a valid category and user.
- Deleting an activity automatically cascades deletion to its `activity_media` rows, and the Express backend removes the physical files from `server/uploads/`.

---

## 2. Importing into MySQL Workbench

1. Open **MySQL Workbench** and connect to your local **MySQL Server 8.0** instance.
2. Go to **File → Open SQL Script...** and select:
   ```
   database/kap_portfolio_db.sql
   ```
3. Click the **Lightning Bolt (Execute)** icon to run the entire script.
4. Refresh the **Schemas** sidebar on the left — you should now see **`kap_portfolio_db`** with 4 tables:
   - `users`
   - `activity_categories` (9 categories preloaded)
   - `activities` (7 clearly labeled `[Sample]` records preloaded)
   - `activity_media`
5. *(Optional)* To view the visual diagram in MySQL Workbench:
   - Go to **Database → Reverse Engineer...**
   - Select your connection, check **`kap_portfolio_db`**, and complete the wizard to generate the interactive EER Diagram.

---

## 3. Configuring & Running the Backend API

1. Copy `server/.env.example` to `server/.env` and update your MySQL credentials:
   ```env
   PORT=5000
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=kap_portfolio_db
   JWT_SECRET=replace_with_a_long_random_secret
   ADMIN_EMAIL=admin@kap-portfolio.local
   ADMIN_PASSWORD=YourStrongPassword!
   ADMIN_USERNAME=Krisha Publico
   CLIENT_ORIGIN=http://localhost:5173
   ```
2. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
3. Seed the bcrypt-hashed admin password into MySQL (`users` table):
   ```bash
   npm run seed
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   API runs at `http://localhost:5000/api`. Health check: `http://localhost:5000/api/health`.
5. In another terminal (project root), run the Vite frontend:
   ```bash
   npm run dev
   ```
   Vite automatically proxies `/api` and `/uploads` requests to `http://localhost:5000` (configured in `vite.config.js`).

---

## 4. API Endpoint Overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | Public | Verify Express & MySQL connection |
| `POST` | `/api/auth/login` | Public | Authenticate admin (sets `HttpOnly` JWT cookie) |
| `POST` | `/api/auth/logout` | Public | Clear session cookie |
| `GET` | `/api/auth/me` | Auth | Check current authenticated admin session |
| `GET` | `/api/categories` | Public | List all activity categories |
| `POST` | `/api/categories` | Admin | Create a new category |
| `GET` | `/api/activities` | Public / Admin | Search, filter by category/year, sort newest/oldest |
| `GET` | `/api/activities/:id` | Public / Admin | Retrieve full activity details + attached media |
| `POST` | `/api/activities` | Admin | Create activity + upload multiple images/documents |
| `PUT` | `/api/activities/:id` | Admin | Update activity + add/remove attached media |
| `DELETE` | `/api/activities/:id` | Admin | Delete activity + cascade DB & remove uploaded files |
