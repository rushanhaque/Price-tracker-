# Environment Variables Setup

Create a `.env` file in the root directory with the following variables:

## Required Variables

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Optional Variables (for production)

```env
# Email Notifications (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
EMAIL_FROM=noreply@yourdomain.com

# Redis (for job queue - optional)
REDIS_URL=redis://localhost:6379

# Scraping Service (optional)
SCRAPER_API_KEY=your-api-key
```

## Generating NEXTAUTH_SECRET

Run this command to generate a secure secret:

**Linux/Mac:**
```bash
openssl rand -base64 32
```

**Windows (PowerShell):**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**Or use an online generator:**
Visit https://generate-secret.vercel.app/32

## Database URLs

### SQLite (Development - Default)
```env
DATABASE_URL="file:./dev.db"
```

### PostgreSQL (Production)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/pricetracker"
```

### Supabase (Free PostgreSQL)
```env
DATABASE_URL="postgresql://user:password@db.xxxxx.supabase.co:5432/postgres"
```


