export interface Product {
  id: string
  userId: string
  name: string
  url: string
  retailer: string
  imageUrl: string | null
  currentPrice: number
  originalPrice: number
  targetPrice: number | null
  category: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
  priceHistory?: PriceHistory[]
  alerts?: Alert[]
}

export interface PriceHistory {
  id: string
  productId: string
  price: number
  availability: boolean
  checkedAt: string
}

export interface Alert {
  id: string
  userId: string
  productId: string
  alertType: 'drop' | 'threshold' | 'any_change'
  thresholdPrice: number | null
  isActive: boolean
  notifiedAt: string | null
  createdAt: string
  product?: Product
}


