/**
 * About page statistics.
 *
 * `confirmed: false` keeps a figure off the website; only confirmed items are
 * published. `value` is the final number, `suffix` follows it (e.g. "+", "%"),
 * and `from` is where the count-up animation starts.
 */
export const stats = [
  { id: 'experience', value: 5, from: 0, suffix: '+', label: 'Years Of Experience', confirmed: true },
  { id: 'products', value: 6, from: 0, suffix: '+', label: 'Our Products', confirmed: true },
  { id: 'customers', value: 60, from: 0, suffix: '+', label: 'Satisfied Customers', confirmed: true },
  { id: 'success', value: 99, from: 0, suffix: '%', label: 'Our Success Rates', confirmed: true },
]

export const getPublishedStats = () => stats.filter((stat) => stat.confirmed)
