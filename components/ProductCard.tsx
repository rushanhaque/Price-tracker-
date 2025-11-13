'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Product } from '@/types'
import { formatPrice, getPriceChangeColor } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  onDelete: (id: string) => void
}

export default function ProductCard({ product, onDelete }: ProductCardProps) {
  const [deleting, setDeleting] = useState(false)
  const [checking, setChecking] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to remove this product?')) return
    setDeleting(true)
    try {
      await onDelete(product.id)
    } finally {
      setDeleting(false)
    }
  }

  const handleCheckPrice = async () => {
    setChecking(true)
    try {
      const response = await fetch(`/api/products/${product.id}/check-price`, {
        method: 'POST',
      })
      if (response.ok) {
        // Refresh the page or update state
        window.location.reload()
      }
    } catch (error) {
      console.error('Error checking price:', error)
      alert('Failed to check price. Please try again.')
   
} finally {
      setChecking(false)
    }
  }

  const latestPrice = product.priceHistory?.[0]?.price || product.currentPrice
  const priceChange = latestPrice - product.originalPrice
  const priceChangePercent = product.originalPrice > 0 
    ? ((priceChange / product.originalPrice) * 100).toFixed(1)
    : 0

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {product.imageUrl && (
        <div className="aspect-w-16 aspect-h-9 bg-gray-200">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
        <div className="mb-2">
          <span className="text-gray-600 text-sm">{product.retailer}</span>
        </div>
        <div className="mb-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(latestPrice)}
            </span>
            {priceChange !== 0 && (
              <span
                className={`text-sm font-medium ${
                  priceChange < 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {priceChange > 0 ? '+' : ''}
                {formatPrice(priceChange)} ({priceChangePercent}%)
              </span>
            )}
          </div>
          {product.originalPrice > 0 && (
            <div className="text-sm text-gray-500 mt-1">
              Original: {formatPrice(product.originalPrice)}
            </div>
          )}
        </div>
        <div className="flex space-x-2">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700 text-sm"
          >
            View Details
          </Link>
          <button
            onClick={handleCheckPrice}
            disabled={checking}
            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 text-sm disabled:opacity-50"
            title="Check current price"
          >
            {checking ? '...' : '↻'}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm disabled:opacity-50"
            title="Remove product"
          >
            {deleting ? '...' : '×'}
          </button>
        </div>
      </div>
    </div>
  )
}


