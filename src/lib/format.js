/** Formatta un importo espresso in centesimi come prezzo in euro (es. 650 → "6,50 €"). */
export const formatPrice = (cents) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100)
