'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import PriceChart from './PriceChart'

interface ProductDetailsProps {
  productId: string
}

export default function ProductDetails({ productId }: ProductDetailsProps) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [checking, setChecking] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [productId])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${productId}`)
      if (response.ok) {
        const data = await response.json()
        setProduct(data.product)
      } else if (response.status === 404) {
        router.push('/')
      }
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCheckPrice = async () => {
    setChecking(true)
    try {
      const response = await fetch(`/api/products/${productId}/check-price`, {
        method: 'POST',
      })
      if (response.ok) {
        fetchProduct()
      } else {
        alert('Failed to check price. Please try again.')
      }
    } catch (error) {
      console.error('Error checking price:', error)
      alert('Failed to check price. Please try again.')
    } finally {
      setChecking(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  if (!product) {
    return null
  }

  const latestPrice = product.priceHistory?.[0]?.price || product.currentPrice
  const priceChange = latestPrice - product.originalPrice
  const priceChangePercent = product.originalPrice > 0
    ? ((priceChange / product.originalPrice) * 100).toFixed(1)
    : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-blue-600 hover:text-blue-700">
              ← Back to Dashboard
            </Link>
            <h1 className="text-xl font-bold text-gray-900">Product Details</h1>
            <div></div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            {product.imageUrl && (
              <div>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full rounded-lg"
                />
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold mb-4">{product.name}</h2>
              <div className="space-y-3 mb-6">
                <div>
                  <span className="text-gray-600">Retailer:</span>{' '}
                  <span className="font-medium">{product.retailer}</span>
                </div>
                {product.category && (
                  <div>
                    <span className="text-gray-600">Category:</span>{' '}
                    <span className="font-medium">{product.category}</span>
                  </div>
                )}
                <div>
                  <span className="text-gray-600">Current Price:</span>{' '}
                  <span className="text-2xl font-bold text-gray-900">
                    {formatPrice(latestPrice)}
                  </span>
                </div>
                {product.originalPrice > 0 && (
                  <div>
                    <span className="text-gray-600">Original Price:</span>{' '}
                    <span className="font-medium">{formatPrice(product.originalPrice)}</span>
                  </div>
                )}
                {priceChange !== 0 && (
                  <div>
                    <span className="text-gray-600">Price Change:</span>{' '}
                    <span
                      className={`font-medium ${
                        priceChange < 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {priceChange > 0 ? '+' : ''}
                      {formatPrice(priceChange)} ({priceChangePercent}%)
                    </span>
                  </div>
                )}
                {product.targetPrice && (
                  <div>
                    <span className="text-gray-600">Target Price:</span>{' '}
                    <span className="font-medium">{formatPrice(product.targetPrice)}</span>
                  </div>
                )}
              </div>
              <div className="flex space-x-3">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  View on {product.retailer}
                </a>
                <button
                  onClick={handleCheckPrice}
                  disabled={checking}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 disabled:opacity-50"
                >
                  {checking ? 'Checking...' : 'Check Price Now'}
                </button>
              </div>
              {product.notes && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-medium mb-2">Notes:</h3>
                  <p className="text-gray-600">{product.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {product.priceHistory && product.priceHistory.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Price History</h3>
            <PriceChart priceHistory={product.priceHistory} />
          </div>
        )}
      </main>
    </div>
  )
}


