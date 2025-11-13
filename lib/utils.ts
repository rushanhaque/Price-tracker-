export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function getPriceChangeColor(change: number): string {
  if (change < 0) return 'text-green-600'
  if (change > 0) return 'text-red-600'
  return 'text-gray-600'
}


