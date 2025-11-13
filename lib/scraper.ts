import axios from 'axios'
import * as cheerio from 'cheerio'

export interface ProductInfo {
  name: string
  price: number
  imageUrl: string | null
  availability: boolean
}

export async function scrapeProduct(url: string): Promise<ProductInfo> {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      timeout: 10000,
    })

    const $ = cheerio.load(response.data)
    const retailer = extractRetailer(url)

    switch (retailer) {
      case 'Amazon':
        return scrapeAmazon($, url)
      case 'Flipkart':
        return scrapeFlipkart($, url)
      case 'Myntra':
        return scrapeMyntra($, url)
      case 'eBay':
        return scrapeEbay($, url)
      default:
        return scrapeGeneric($, url)
    }
  } catch (error) {
    console.error('Scraping error:', error)
    throw new Error('Failed to scrape product')
  }
}

function extractRetailer(url: string): string {
  try {
    const hostname = new URL(url).hostname.toLowerCase()
    if (hostname.includes('amazon')) return 'Amazon'
    if (hostname.includes('flipkart')) return 'Flipkart'
    if (hostname.includes('myntra')) return 'Myntra'
    if (hostname.includes('ebay')) return 'eBay'
    if (hostname.includes('walmart')) return 'Walmart'
    if (hostname.includes('target')) return 'Target'
    if (hostname.includes('bestbuy')) return 'Best Buy'
    return 'Generic'
  } catch {
    return 'Generic'
  }
}

function scrapeAmazon($: cheerio.CheerioAPI, url: string): ProductInfo {
  // Amazon product page selectors
  const name = $('#productTitle').text().trim() || 
               $('h1.a-size-large').text().trim() ||
               'Product Name'
  
  const priceText = $('#priceblock_ourprice').text() ||
                    $('#priceblock_dealprice').text() ||
                    $('.a-price-whole').first().text() ||
                    $('[data-a-color="price"] .a-offscreen').first().text() ||
                    '0'
  
  const price = parsePrice(priceText)
  
  const imageUrl = $('#landingImage').attr('src') ||
                   $('#imgBlkFront').attr('src') ||
                   $('.a-dynamic-image').first().attr('src') ||
                   null
  
  const availability = !$('#availability .a-color-success').length ||
                      $('#availability span').text().toLowerCase().includes('in stock')

  return {
    name,
    price,
    imageUrl,
    availability,
  }
}

function scrapeFlipkart($: cheerio.CheerioAPI, url: string): ProductInfo {
  const name = $('span.B_NuCI').text().trim() ||
               $('h1[class*="product"]').text().trim() ||
               $('h1').first().text().trim() ||
               'Product Name'
  
  const priceText = $('div._30jeq3._16Jk6d').text() ||
                    $('div[class*="price"]').first().text() ||
                    $('._30jeq3').first().text() ||
                    '0'
  
  const price = parsePrice(priceText)
  
  const imageUrl = $('img._396cs4._2amPTt._3qGmMb').attr('src') ||
                   $('._2r_T1I._396QI4').attr('src') ||
                   $('img[class*="product"]').first().attr('src') ||
                   null
  
  const availability = !$('button._2KpZ6l._2U9uOA._3v1-ww').hasClass('_1iyjqJ') ||
                      $('button._2KpZ6l._2U9uOA._3v1-ww').text().toLowerCase().includes('add to cart')

  return {
    name,
    price,
    imageUrl,
    availability: availability || true,
  }
}

function scrapeMyntra($: cheerio.CheerioAPI, url: string): ProductInfo {
  const name = $('h1.pdp-title').text().trim() ||
               $('h1.pdp-name').text().trim() ||
               $('h1').first().text().trim() ||
               'Product Name'
  
  const priceText = $('span.pdp-price').text() ||
                    $('div.pdp-price').text() ||
                    $('span[class*="price"]').first().text() ||
                    '0'
  
  const price = parsePrice(priceText)
  
  const imageUrl = $('img.image-grid-image').first().attr('src') ||
                   $('img[class*="product"]').first().attr('src') ||
                   $('meta[property="og:image"]').attr('content') ||
                   null
  
  const availability = $('button.pdp-add-to-bag').length > 0 ||
                      !$('span[class*="sold-out"]').length

  return {
    name,
    price,
    imageUrl,
    availability: availability || true,
  }
}

function scrapeEbay($: cheerio.CheerioAPI, url: string): ProductInfo {
  const name = $('#x-item-title-label').text().trim() ||
               $('h1#x-item-title-label').text().trim() ||
               'Product Name'
  
  const priceText = $('#prcIsum').text() ||
                    $('.notranslate').first().text() ||
                    '0'
  
  const price = parsePrice(priceText)
  
  const imageUrl = $('#icImg').attr('src') ||
                   $('[data-testid="ux-image-carousel-item"] img').first().attr('src') ||
                   null
  
  const availability = true // eBay listings are typically available

  return {
    name,
    price,
    imageUrl,
    availability,
  }
}

function scrapeGeneric($: cheerio.CheerioAPI, url: string): ProductInfo {
  // Generic scraping fallback
  const name = $('h1').first().text().trim() ||
               $('title').text().trim() ||
               'Product Name'
  
  // Try to find price in common formats
  const priceSelectors = [
    '[class*="price"]',
    '[id*="price"]',
    '[data-price]',
    '.price',
    '#price',
  ]
  
  let price = 0
  for (const selector of priceSelectors) {
    const priceText = $(selector).first().text()
    price = parsePrice(priceText)
    if (price > 0) break
  }
  
  const imageUrl = $('meta[property="og:image"]').attr('content') ||
                   $('img').first().attr('src') ||
                   null

  return {
    name,
    price,
    imageUrl,
    availability: true,
  }
}

function parsePrice(priceText: string): number {
  if (!priceText) return 0
  
  // Remove currency symbols and extract number
  const cleaned = priceText.replace(/[^\d.,]/g, '')
  const number = parseFloat(cleaned.replace(',', ''))
  
  return isNaN(number) ? 0 : number
}


