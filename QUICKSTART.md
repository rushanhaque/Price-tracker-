# Quick Start Guide

Get your Price Tracker app running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env` file:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=change-this-to-a-random-string
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Quick secret generation:**
- Mac/Linux: `openssl rand -base64 32`
- Windows PowerShell: `[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))`

## Step 3: Initialize Database

```bash
npx prisma generate
npx prisma db push
```

## Step 4: Start Development Server

```bash
npm run dev
```

## Step 5: Open Your Browser

Navigate to [http://localhost:3000](http://localhost:3000)

## First Steps

1. **Register** a new account at `/register`
2. **Login** with your credentials
3. **Add a product** by clicking "Add Product" and pasting a product URL
4. **View your products** on the dashboard
5. **Click on a product** to see price history and details

## Testing Product URLs

Try adding products from:
- Amazon: `https://www.amazon.com/dp/B08N5WRWNW`
- eBay: `https://www.ebay.com/itm/1234567890`
- Other retailers (may need custom scraper logic)

## Troubleshooting

### Database errors
- Make sure `.env` file exists with `DATABASE_URL`
- Run `npx prisma generate` and `npx prisma db push`

### Scraping not working
- Some retailers block automated requests
- Try different product URLs
- Check browser console for errors

### Port already in use
- Change port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

## Next Steps

- Set up email notifications (see README.md)
- Configure scheduled price checks
- Deploy to production (Vercel, Railway, etc.)


