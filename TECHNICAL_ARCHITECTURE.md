# Technical Architecture & Stack Recommendations

## 🏗️ Recommended Tech Stack

### Frontend
**Recommended: React + Next.js + TypeScript**
- **React**: Component-based UI library
- **Next.js**: Server-side rendering, API routes, excellent for SEO
- **TypeScript**: Type safety and better developer experience
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Recharts/Chart.js**: For price history visualizations

**Alternative Options:**
- Vue.js + Nuxt.js (if prefer Vue ecosystem)
- SvelteKit (lightweight and fast)

### Backend
**Recommended: Node.js + Express + TypeScript**
- **Node.js**: JavaScript runtime, good for I/O-intensive tasks
- **Express**: Fast, minimalist web framework
- **TypeScript**: Type safety across full stack

**Alternative Options:**
- Python + FastAPI/Django (better for data analysis/ML)
- Python + Flask (lightweight option)

### Database
**Recommended: PostgreSQL + Redis**
- **PostgreSQL**: Main database for users, products, prices
- **Redis**: Caching, session storage, rate limiting
- **TimescaleDB** (PostgreSQL extension): Optimized for time-series data (price history)

**Alternative Options:**
- MongoDB (if prefer NoSQL)
- Supabase (PostgreSQL with built-in auth and real-time)

### Price Scraping
**Recommended Stack:**
- **Puppeteer/Playwright**: For JavaScript-based scraping
- **BeautifulSoup + Scrapy**: For Python-based scraping
- **Cheerio**: Fast server-side HTML parsing (Node.js)
- **Rotating Proxies**: Bright Data, ScraperAPI, or ScrapingBee

### Task Queue & Scheduling
**Recommended:**
- **Bull Queue** (Node.js): For managing price check jobs
- **Redis**: As the queue backend
- **node-cron**: For scheduling periodic tasks

**Alternative:**
- **Celery** (Python): If using Python backend

### Authentication
**Recommended:**
- **NextAuth.js** (Next.js): Built-in auth solution
- **JWT**: Token-based authentication
- **bcrypt**: Password hashing

**Alternative:**
- **Firebase Auth**: If prefer managed service
- **Auth0**: Enterprise-grade auth service

### Notifications
**Recommended:**
- **SendGrid** or **Resend**: Email notifications
- **Web Push API**: Browser push notifications
- **Firebase Cloud Messaging**: Mobile push (if mobile app later)

### Hosting & Deployment
**Recommended:**
- **Vercel**: Frontend deployment (Next.js optimized)
- **Railway/Render**: Backend hosting (easy PostgreSQL setup)
- **Supabase**: Alternative all-in-one (DB + Auth + Storage)

**Alternative:**
- **AWS**: EC2, RDS, S3, SES (more complex, more control)
- **DigitalOcean**: Simple VPS hosting
- **Heroku**: Easy deployment (paid, simpler)

---

## 📐 System Architecture

### High-Level Architecture
```
┌─────────────────┐
│   Web Browser   │
│   (React App)   │
└────────┬────────┘
         │
         │ HTTPS
         │
┌────────▼────────┐
│   Next.js API   │
│     Routes      │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│Redis  │ │Postgres│
│Cache  │ │Database│
└───────┘ └────────┘
         │
┌────────▼────────┐
│  Worker Service │
│  (Price Checks) │
└────────┬────────┘
         │
┌────────▼────────┐
│  Scraping Jobs  │
│  (Bull Queue)   │
└─────────────────┘
```

### Component Breakdown

#### 1. Frontend Application
- **Pages**: Dashboard, Product Details, Settings, Login/Register
- **Components**: ProductCard, PriceChart, AlertSettings, etc.
- **State Management**: React Context or Zustand (lightweight)
- **API Client**: Axios or Fetch for API calls

#### 2. Backend API
- **REST Endpoints**: `/api/products`, `/api/prices`, `/api/alerts`
- **Authentication Middleware**: JWT verification
- **Rate Limiting**: Prevent API abuse
- **Error Handling**: Consistent error responses

#### 3. Worker Service
- **Price Checker**: Scheduled jobs to check prices
- **Scraper Service**: Web scraping logic per retailer
- **Alert Service**: Send notifications when prices change
- **Data Processor**: Store price history, calculate statistics

#### 4. Database Schema (PostgreSQL)

**Users Table**
```sql
- id (UUID, primary key)
- email (string, unique)
- password_hash (string)
- name (string)
- created_at (timestamp)
- notification_preferences (JSON)
```

**Products Table**
```sql
- id (UUID, primary key)
- user_id (UUID, foreign key)
- name (string)
- url (string)
- retailer (string)
- image_url (string)
- current_price (decimal)
- target_price (decimal, nullable)
- category (string, nullable)
- created_at (timestamp)
```

**Price History Table**
```sql
- id (UUID, primary key)
- product_id (UUID, foreign key)
- price (decimal)
- checked_at (timestamp)
- availability (boolean)
```

**Alerts Table**
```sql
- id (UUID, primary key)
- user_id (UUID, foreign key)
- product_id (UUID, foreign key)
- alert_type (enum: drop, threshold, any_change)
- threshold_price (decimal, nullable)
- notified_at (timestamp, nullable)
- is_active (boolean)
```

---

## 🔄 Data Flow

### Adding a Product
1. User enters product URL
2. Frontend sends POST to `/api/products`
3. Backend validates URL and extracts product info
4. Initial price scrape performed
5. Product saved to database
6. Worker scheduled to check price periodically
7. Response sent back to frontend

### Price Check Workflow
1. Worker picks up scheduled job from queue
2. Scraper fetches current price from retailer
3. Compare with last known price
4. Store new price in price_history table
5. Check if alert conditions met
6. If yes, send notification and update alerts table
7. Log job completion

### Notification Flow
1. Alert triggered (price drop detected)
2. Check user notification preferences
3. Generate notification message
4. Send via email/push (based on preferences)
5. Mark alert as notified
6. Update notification timestamp

---

## 🛡️ Security Considerations

### Web Scraping Ethics
- **Respect robots.txt**: Check and honor robots.txt files
- **Rate Limiting**: Don't overload retailer servers
- **User-Agent**: Use legitimate user agents
- **Proxies**: Rotate IPs to avoid blocking
- **Legal Compliance**: Review terms of service

### Application Security
- **Input Validation**: Sanitize all user inputs
- **SQL Injection Prevention**: Use parameterized queries
- **XSS Protection**: Escape user-generated content
- **CORS**: Configure properly for production
- **HTTPS**: Enforce SSL/TLS everywhere
- **Secrets Management**: Use environment variables, never commit secrets

---

## 📦 Project Structure

```
price-tracker/
├── frontend/                 # Next.js app
│   ├── src/
│   │   ├── app/             # Next.js app router pages
│   │   ├── components/      # React components
│   │   ├── lib/             # Utilities, API clients
│   │   ├── hooks/           # Custom React hooks
│   │   └── types/           # TypeScript types
│   ├── public/              # Static assets
│   └── package.json
│
├── backend/                 # Express API
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Route handlers
│   │   ├── models/          # Database models
│   │   ├── services/        # Business logic
│   │   │   ├── scraper/     # Scraping logic
│   │   │   ├── notifications/ # Notification service
│   │   └── middleware/      # Auth, validation, etc.
│   └── package.json
│
├── worker/                  # Background job processor
│   ├── src/
│   │   ├── jobs/            # Job definitions
│   │   ├── scrapers/        # Retailer-specific scrapers
│   │   └── processors/      # Data processors
│   └── package.json
│
├── shared/                  # Shared code (types, utils)
│   └── types/               # Shared TypeScript types
│
├── docker-compose.yml       # Local development setup
├── .env.example             # Environment variables template
└── README.md
```

---

## 🚀 Development Workflow

### Local Development Setup
1. **Prerequisites**: Node.js 18+, PostgreSQL, Redis
2. **Install Dependencies**: `npm install` in each directory
3. **Environment Variables**: Copy `.env.example` to `.env`
4. **Database Setup**: Run migrations
5. **Start Services**: 
   - `npm run dev` (frontend)
   - `npm run dev` (backend)
   - `npm run worker` (worker service)

### Environment Variables Needed
```env
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/pricetracker
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-secret-key
NEXTAUTH_SECRET=your-nextauth-secret

# Email
SENDGRID_API_KEY=your-api-key
EMAIL_FROM=noreply@yourdomain.com

# Scraping
SCRAPER_API_KEY=your-api-key (optional)

# App
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 📈 Scalability Considerations

### Future Optimizations
- **Caching**: Cache product pages and price data
- **CDN**: Serve static assets via CDN
- **Database Indexing**: Index frequently queried fields
- **Horizontal Scaling**: Multiple worker instances
- **Load Balancing**: Distribute traffic across servers
- **Database Sharding**: If database becomes bottleneck
- **Message Queue**: RabbitMQ or AWS SQS for job distribution

### Monitoring & Logging
- **Error Tracking**: Sentry or Rollbar
- **Analytics**: Google Analytics or Plausible
- **Logging**: Winston (Node.js) or structured logging
- **Uptime Monitoring**: UptimeRobot or Pingdom
- **Performance**: New Relic or Datadog

---

## 🧪 Testing Strategy

### Frontend Testing
- **Unit Tests**: Jest + React Testing Library
- **E2E Tests**: Playwright or Cypress
- **Component Tests**: Storybook for component documentation

### Backend Testing
- **Unit Tests**: Jest for business logic
- **Integration Tests**: Test API endpoints
- **Scraper Tests**: Mock HTML responses

---

## 📚 Recommended Libraries & Tools

### Frontend
- `next`: React framework
- `react-query` or `swr`: Data fetching and caching
- `recharts`: Chart library
- `date-fns`: Date manipulation
- `zod`: Schema validation
- `react-hook-form`: Form handling

### Backend
- `express`: Web framework
- `prisma` or `typeorm`: ORM for database
- `bull`: Job queue
- `nodemailer`: Email sending
- `cheerio`: HTML parsing
- `puppeteer`: Browser automation
- `axios`: HTTP client

### DevOps
- `docker`: Containerization
- `docker-compose`: Local development
- `eslint`: Code linting
- `prettier`: Code formatting
- `husky`: Git hooks
- `github-actions`: CI/CD

---

## 🎯 Quick Start Recommendation

**Best Stack for Rapid Development:**
1. **Next.js** (Full-stack React with API routes)
2. **Prisma** (Type-safe ORM)
3. **PostgreSQL** (via Supabase for easy setup)
4. **Redis** (for caching and queues)
5. **BullMQ** (job queue)
6. **Tailwind CSS** (styling)
7. **Vercel** (deployment)

This stack allows you to:
- Build frontend and backend in one codebase
- Deploy easily to Vercel
- Use Supabase for managed PostgreSQL + auth
- Rapidly prototype and iterate


