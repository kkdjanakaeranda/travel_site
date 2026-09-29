# Shifting WanderLuxe Database to Supabase

This guide walks you through connecting WanderLuxe's Express & Prisma backend directly to your **Supabase PostgreSQL** instance, pushing the schema, and seeding all expedition data.

---

## Why this Architecture?

1. **Enterprise Reliability**: Keeps server-side price validation, JWT authentication, and booking integrity intact.
2. **Zero Code Changes in Frontend**: The React UI continues querying the high-performance async service layer seamlessly.
3. **Prisma Connection Pooling**: Configured with Supabase's **Supavisor** connection pooler (`DATABASE_URL`) for runtime speed and a **Direct Connection** (`DIRECT_URL`) for schema migrations.
4. **Instant Web Dashboard**: All your WanderLuxe data will be instantly viewable, searchable, and editable via the Supabase Table Editor and SQL Editor.

---

## Step-by-Step Migration Guide

### 1. Create a Supabase Project

1. Log in to [Supabase](https://supabase.com) and click **"New Project"**.
2. Give your project a name (e.g. `wanderluxe-travel`).
3. Set a strong database password (keep this password handy!).
4. Choose your preferred region (e.g. `ap-southeast-1` or `us-east-1`).
5. Wait ~1-2 minutes for the database to provision.

---

### 2. Copy Database Connection Strings

In your Supabase project dashboard:

1. Click the **Project Settings** (gear icon) in the left sidebar.
2. Navigate to **Database**.
3. Scroll down to the **Connection string** section.
4. Select the **URI** tab.

You will need two connection strings:

#### A. Connection Pooler URI (for `DATABASE_URL`):
* Mode: **Transaction** (Port `6543`)
* Look for:
  ```
  postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true
  ```

#### B. Direct Connection URI (for `DIRECT_URL`):
* Mode: **Session** or uncheck "Use connection pooling" (Port `5432`)
* Look for:
  ```
  postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres
  ```
  *(or `postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres`)*

---

### 3. Update `server/.env`

Open [`server/.env`](file:///c:/Users/DELL/projectsNew/travel_site/server/.env) and replace the local PostgreSQL URLs with your Supabase credentials:

```env
# Supabase Transaction Pooler (Port 6543)
DATABASE_URL="postgresql://postgres.[PROJECT_REF]:[YOUR_PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Supabase Direct Connection (Port 5432)
DIRECT_URL="postgresql://postgres.[PROJECT_REF]:[YOUR_PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

PORT=5000
JWT_SECRET="travel_platform_secure_jwt_secret_key_2026"
CORS_ORIGIN="http://localhost:5173"
NODE_ENV="development"
```

> **Important**: Replace `[YOUR_PASSWORD]` with your actual Supabase database password. If your password contains special characters (like `@`, `#`, `%`), URL-encode them (e.g., `#` becomes `%23`).

---

### 4. Push Schema & Seed Data to Supabase

Run the following commands from the root of your project:

#### Windows PowerShell:
```powershell
# 1. Push all 10 tables to Supabase
npm.cmd --prefix server run prisma:push

# 2. Seed destinations, tours, hotels, activities, reviews, and demo users
npm.cmd --prefix server run prisma:seed
```

#### Bash / macOS / Linux:
```bash
# 1. Push all 10 tables to Supabase
npm --prefix server run prisma:push

# 2. Seed destinations, tours, hotels, activities, reviews, and demo users
npm --prefix server run prisma:seed
```

---

### 5. Alternative: 1-Click SQL Editor Setup

If you prefer not to use the command line to create tables, you can execute the raw SQL directly:

1. Open your Supabase Dashboard and click **SQL Editor** in the left sidebar.
2. Click **New Query**.
3. Open [`supabase/schema.sql`](file:///c:/Users/DELL/projectsNew/travel_site/supabase/schema.sql) in this repository, copy all contents, paste them into the SQL editor, and click **Run**.
4. Then run `npm.cmd --prefix server run prisma:seed` to populate the dataset!

---

### 6. Start the Application

Once seeded, start both backend and frontend:

```powershell
# Terminal 1: Start Express API server (connected to Supabase)
npm.cmd --prefix server run dev

# Terminal 2: Start Vite Frontend
npm.cmd run dev
```

* **Frontend**: `http://localhost:5173`
* **API Health Check**: `http://localhost:5000/api/health`
* **Supabase Dashboard**: Check the **Table Editor** to inspect live records!
