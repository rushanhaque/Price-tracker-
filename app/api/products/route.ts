import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { scrapeProduct } from '@/lib/scraper'
import { z } from 'zod'

const productSchema = z.object({
  url: z.string().url(),
  targetPrice: z.number().optional(),
  category: z.string().optional(),
  notes: z.string().optional(),
})

// GET - List all products for the user
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const products = await prisma.product.findMany({
      where: { userId: session.user.id },
      include: {
        priceHistory: {
          orderBy: { checkedAt: 'desc' },
          take: 1,
        },
        alerts: {
          where: { isActive: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Add a new product
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { url, targetPrice, category, notes } = productSchema.parse(body)

    // Extract retailer from URL
    const retailer = extractRetailer(url)
    
    // Scrape product details
    let productInfo
    try {
      productInfo = await scrapeProduct(url)
    } catch (error) {
      console.error('Scraping error:', error)
      // Create product with placeholder data if scraping fails
      productInfo = {
        name: 'Product Name',
        price: 0,
        imageUrl: null,
        availability: true,
      }
    }
    
    const productData = {
      userId: session.user.id,
      name: productInfo.name,
      url,
      retailer,
      imageUrl: productInfo.imageUrl,
      currentPrice: productInfo.price,
      originalPrice: productInfo.price,
      targetPrice: targetPrice || null,
      category: category || null,
      notes: notes || null,
    }

    const product = await prisma.product.create({
      data: productData,
    })

    // Save initial price history
    if (productInfo.price > 0) {
      await prisma.priceHistory.create({
        data: {
          productId: product.id,
          price: productInfo.price,
          availability: productInfo.availability,
        },
      })
    }

    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function extractRetailer(url: string): string {
  try {
    const hostname = new URL(url).hostname
    if (hostname.includes('amazon')) return 'Amazon'
    if (hostname.includes('ebay')) return 'eBay'
    if (hostname.includes('walmart')) return 'Walmart'
    if (hostname.includes('target')) return 'Target'
    if (hostname.includes('bestbuy')) return 'Best Buy'
    return 'Other'
  } catch {
    return 'Unknown'
  }
}

