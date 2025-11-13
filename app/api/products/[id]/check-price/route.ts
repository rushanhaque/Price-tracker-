import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { scrapeProduct } from '@/lib/scraper'

// POST - Manually trigger price check for a product
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const product = await prisma.product.findFirst({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    })

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    // Scrape current price
    const productInfo = await scrapeProduct(product.url)

    // Update product current price
    const updatedProduct = await prisma.product.update({
      where: { id: params.id },
      data: {
        currentPrice: productInfo.price,
        name: product.name === 'Product Name' ? productInfo.name : product.name,
        imageUrl: product.imageUrl || productInfo.imageUrl,
      },
    })

    // Save price history
    const priceHistory = await prisma.priceHistory.create({
      data: {
        productId: params.id,
        price: productInfo.price,
        availability: productInfo.availability,
      },
    })

    // Check for alerts
    const alerts = await prisma.alert.findMany({
      where: {
        productId: params.id,
        isActive: true,
      },
    })

    for (const alert of alerts) {
      let shouldNotify = false

      if (alert.alertType === 'drop' && productInfo.price < product.currentPrice) {
        shouldNotify = true
      } else if (alert.alertType === 'threshold' && alert.thresholdPrice && productInfo.price <= alert.thresholdPrice) {
        shouldNotify = true
      } else if (alert.alertType === 'any_change' && productInfo.price !== product.currentPrice) {
        shouldNotify = true
      }

      if (shouldNotify) {
        // TODO: Send notification
        await prisma.alert.update({
          where: { id: alert.id },
          data: { notifiedAt: new Date() },
        })
      }
    }

    return NextResponse.json({
      product: updatedProduct,
      priceHistory,
      priceChange: productInfo.price - product.currentPrice,
    })
  } catch (error) {
    console.error('Error checking price:', error)
    return NextResponse.json(
      { error: 'Failed to check price. Please try again.' },
      { status: 500 }
    )
  }
}


