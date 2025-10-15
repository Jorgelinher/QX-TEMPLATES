export function formatPrice(price, currency = 'PEN') {
  const formatter = new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  
  return formatter.format(price)
}

export function formatPriceUSD(price) {
  return formatPrice(price, 'USD')
}

export function calculateDiscount(originalPrice, currentPrice) {
  if (originalPrice <= currentPrice) return 0
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

export function formatDiscount(discount) {
  return `-${discount}%`
}
