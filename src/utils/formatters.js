/**
 * Formats a number into a USD currency string
 */
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Shortens long descriptions for card views
 */
export const truncateText = (text, limit = 100) => {
  if (text.length <= limit) return text;
  return text.substring(0, limit) + "...";
};