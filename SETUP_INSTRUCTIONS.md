# Setup Instructions to Access the UI

## Prerequisites: Install Node.js

You need Node.js installed to run this application. Follow these steps:

### Step 1: Install Node.js

1. **Download Node.js:**
   - Go to https://nodejs.org/
   - Download the **LTS version** (recommended for most users)
   - Choose the Windows Installer (.msi) for your system (64-bit recommended)

2. **Install Node.js:**
   - Run the downloaded installer
   - Follow the installation wizard
   - **Important:** Make sure to check "Add to PATH" during installation
   - Complete the installation

3. **Verify Installation:**
   - Open a **new** PowerShell or Command Prompt window
   - Run these commands:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., v20.x.x and 10.x.x)

### Step 2: Set Up the Project

Once Node.js is installed, open PowerShell in this directory and run:

```powershell
# 1. Install all dependencies
npm install

# 2. Create .env file (copy and paste this into PowerShell)
@"
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=change-this-to-a-random-secret-key-min-32-chars
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@ | Out-File -FilePath .env -Encoding utf8

# 3. Generate Prisma client
npx prisma generate

# 4. Create database
npx prisma db push

# 5. Start the development server
npm run dev
```

### Step 3: Access the UI

After running `npm run dev`, you should see:
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
```

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You'll see the login page
4. Click "create a new account" to register
5. After registration, you'll be redirected to login
6. Login with your credentials
7. Start adding products to track!

## Quick Commands Reference

```powershell
# Start development server
npm run dev

# Stop server: Press Ctrl+C in the terminal

# Open database viewer (optional)
npm run db:studio
```

## Troubleshooting

### "node is not recognized"
- **Solution:** Node.js is not installed or not in PATH
- Install Node.js from nodejs.org
- Restart your terminal/PowerShell after installation

### "npm is not recognized"
- **Solution:** npm comes with Node.js
- If node works but npm doesn't, reinstall Node.js

### Port 3000 already in use
- **Solution:** Use a different port:
  ```powershell
  npm run dev -- -p 3001
  ```
- Then access: http://localhost:3001

### Database errors
- Make sure `.env` file exists
- Run: `npx prisma generate` and `npx prisma db push`

### Installation takes too long
- This is normal! First install downloads many packages
- Wait for it to complete (may take 2-5 minutes)

## Need Help?

If you encounter any issues:
1. Make sure Node.js is installed correctly
2. Close and reopen your terminal after installing Node.js
3. Make sure you're in the project directory
4. Check that the `.env` file was created correctly







