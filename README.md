# DropKart - Smart Price Tracker & Deal Finder

A clean and simple e-commerce price tracker app with a white theme. Track product prices from multiple shopping websites and get notified when prices drop, discounts appear, or sales start.

## ✨ Features

### Core Features
- ✅ **User Authentication**: Login with email/password or Google OAuth
- ✅ **Price Tracking**: Track products from Amazon, Flipkart, Myntra, eBay, and more
- ✅ **Price History Charts**: Visual line graphs showing price trends
- ✅ **Price Alerts**: Get notified when prices drop, reach target, or change
- ✅ **Clean White Theme**: Simple, fast, and professional design
- ✅ **Dark Mode**: Optional dark mode with smooth transitions
- ✅ **Product Management**: Easy dashboard to manage tracked products

### Advanced Features (In Progress)
- 🚧 **AI Price Prediction**: Predict future price drops using machine learning
- 🚧 **Wishlist Import**: Import wishlists from Amazon, Flipkart, or Myntra
- 🚧 **Deal Suggestions**: Get recommendations for similar products with better prices
- 🚧 **Coupon Finder**: Discover available coupons and promo codes
- 🚧 **Email Notifications**: Receive alerts via email
- 🚧 **WhatsApp Notifications**: Get alerts on WhatsApp
- 🚧 **Monthly Summary**: Email reports showing total savings

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite (via Prisma) - easily switchable to PostgreSQL
- **Authentication**: NextAuth.js
- **Scraping**: Cheerio (HTML parsing)
- **Charts**: Recharts

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Quick Setup:
```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables (create .env file)
# See SETUP.md for details

# 3. Set up database
npx prisma generate
npx prisma db push

# 4. Start development server
npm run dev

# 5. Open http://localhost:3000 in your browser
```

## Usage

1. **Register an account** at `/register`
2. **Login** at `/login`
3. **Add products** by clicking "Add Product" and entering a product URL
4. **View products** on your dashboard
5. **Check prices** manually or wait for automatic checks
6. **View price history** by clicking on any product
7. **Set up alerts** for price drops or target prices

## Project Structure

```
price-tracker/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── products/     # Product endpoints
│   │   └── alerts/       # Alert endpoints
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   └── products/[id]/    # Product details page
├── components/           # React components
│   ├── Dashboard.tsx
│   ├── ProductCard.tsx
│   ├── AddProductModal.tsx
│   ├── ProductDetails.tsx
│   └── PriceChart.tsx
├── lib/                  # Utility libraries
│   ├── prisma.ts        # Prisma client
│   ├── auth.ts          # NextAuth configuration
│   ├── scraper.ts       # Web scraping logic
│   └── utils.ts         # Helper functions
├── prisma/              # Database schema
│   └── schema.prisma
└── types/               # TypeScript type definitions
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Products
- `GET /api/products` - List all user's products
- `POST /api/products` - Add a new product
- `GET /api/products/[id]` - Get product details
- `DELETE /api/products/[id]` - Remove a product
- `POST /api/products/[id]/check-price` - Manually check price

### Alerts
- `GET /api/alerts` - List all user's alerts
- `POST /api/alerts` - Create a new alert
- `DELETE /api/alerts/[id]` - Remove an alert
- `PATCH /api/alerts/[id]` - Update alert status

## Database Schema

- **User**: User accounts and authentication
- **Product**: Tracked products with URLs and metadata
- **PriceHistory**: Historical price data for each product
- **Alert**: Price alerts and notification preferences

## Web Scraping

The app includes scrapers for:
- Amazon
- eBay
- Generic fallback for other retailers

**Note**: Web scraping may be subject to retailer terms of service. For production use, consider:
- Using official APIs where available
- Implementing rate limiting
- Using proxy services
- Respecting robots.txt files

## Future Enhancements

- [ ] Scheduled automatic price checks (using Bull Queue or cron jobs)
- [ ] Email notifications for price alerts
- [ ] Browser extension for easy product addition
- [ ] Multi-retailer price comparison
- [ ] Price prediction using ML
- [ ] Export price history to CSV
- [ ] Mobile app
- [ ] Dark mode

## Development

### Database Management
```bash
# Open Prisma Studio (visual database editor)
npm run db:studio

# Push schema changes
npm run db:push

# Generate Prisma client
npm run db:generate
```

### Building for Production
```bash
npm run build
npm start
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


