# DropKart - Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the root directory (or copy from `.env.example`):

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional: Google OAuth (for Google Sign In)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Optional: Email notifications
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-email-password

# Optional: WhatsApp notifications (via Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number
```

**To generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 3. Set Up Database
```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push
```

### 4. Start Development Server
```bash
npm run dev
```

### 5. Access the App
Open your browser and navigate to:
**http://localhost:3000**

## First Time Setup

1. **Register an account** at `/register`
2. **Login** at `/login`
3. **Add products** by clicking "Add Product" and entering a product URL
4. **Track prices** and get notified when prices drop

## Features Available

✅ **Basic Features:**
- User authentication (Email/Password & Google OAuth)
- Product price tracking
- Price history charts
- Price alerts
- Light/Dark mode toggle

🚧 **Coming Soon (Partially Implemented):**
- AI Price Prediction
- Wishlist Import (Amazon, Flipkart, Myntra)
- Deal Suggestions
- Coupon Finder
- WhatsApp Notifications
- Monthly Summary Emails

## Troubleshooting

### Database Issues
If you encounter database errors:
```bash
# Reset the database
rm prisma/dev.db
npx prisma db push
```

### Port Already in Use
If port 3000 is already in use:
```bash
# Use a different port
PORT=3001 npm run dev
```

### Google OAuth Not Working
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Update `.env` with your Client ID and Secret

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Open Prisma Studio (database GUI)
npm run db:studio

# Generate Prisma Client
npm run db:generate

# Push schema changes
npm run db:push
```

## Support

For issues or questions, please check the main README.md file or open an issue on GitHub.

