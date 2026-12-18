// Current promotions. Each one has a start/end window so it shows and hides
// itself without a redeploy. Dates are inclusive, in the visitor's local time.

export const ORDER_URL = 'https://hyderabadhouse.hungerrush.com/Order/OrderType'

// Buy one biryani, get the second at 75% off. Online orders only.
export const BIRYANI_BOGO = {
  start: '2026-12-18',
  end: '2027-01-17',
  dates: 'December 18 – January 17',
  headline: 'Buy one biryani, get the second at 75% off',
  terms: 'Mix & match biryani and pulav. Available in all sizes: Regular, Jumbo, Half Tray, Full Tray and Family. Online orders only. Both biryanis must be the same size.',
}

// Late-night happy hour. Recurring, no end date.
export const HAPPY_HOUR = {
  days: 'Friday & Saturday',
  daysShort: 'Fri & Sat',
  time: '9 PM – Midnight',
  timeShort: '9 PM – 12 AM',
}

export function isPromoLive(promo, today = new Date()) {
  const start = new Date(promo.start + 'T00:00:00')
  const end = new Date(promo.end + 'T23:59:59')
  return today >= start && today <= end
}
