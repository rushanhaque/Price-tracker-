# 🚀 Quick Start Guide - Access DropKart UI

## Step-by-Step Setup

### 1. Install Dependencies
Open your terminal in the project folder and run:
```bash
npm install --legacy-peer-deps
```

### 2. Set Up Database
```bash
npx prisma generate
npx prisma db push
```

### 3. Start the Development Server
```bash
npm run dev
```

### 4. Access the UI
Open your web browser and go to:
```
http://localhost:3000
```

## First Steps

1. **Register an Account**
   - Click "create a new account" or go to `/register`
   - Enter your email and password
   - Or use "Sign in with Google" if you've configured Google OAuth

2. **Login**
   - Go to `/login` 
   - Enter your credentials or use Google Sign In

3. **Start Tracking Products**
   - Click "Add Product" button
   - Enter a product URL from Amazon, Flipkart, Myntra, or other supported retailers
   - The app will automatically track the price

4. **Toggle Theme**
   - Click the moon/sun icon in the top right to switch between light and dark mode

## Troubleshooting

### If npm install fails:
- Try: `npm install --legacy-peer-deps --force`
- Or: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### If database setup fails:
- Make sure you have a `.env` file with `DATABASE_URL="file:./dev.db"`
- Try: `npx prisma db push --force-reset` (⚠️ This will delete all data)

### If port 3000 is in use:
- The server will automatically try port 3001, 3002, etc.
- Check the terminal output for the actual port number

### If you see errors about missing modules:
- Run `npm install` again
- Make sure you're in the project root directory

## Need Help?

Check the full documentation in:
- `SETUP.md` - Detailed setup instructions
- `README.md` - Complete feature list and documentation

