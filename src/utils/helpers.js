/**
 * Format rating to one decimal place
 * @param {number} rating - Rating value
 * @returns {string} Formatted rating
 */
export const formatRating = (rating) => {
  return rating ? rating.toFixed(1) : 'N/A';
};

/**
 * Format release date
 * @param {string} dateString - Date string from API
 * @returns {string} Formatted date
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 100) => {
  if (!text) return '';
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

/**
 * Format runtime in minutes to hours and minutes
 * @param {number} minutes - Runtime in minutes
 * @returns {string} Formatted runtime
 */
export const formatRuntime = (minutes) => {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

/**
 * Get rating color based on score
 * @param {number} rating - Rating score
 * @returns {string} Tailwind color class
 */
export const getRatingColor = (rating) => {
  if (rating >= 8) return 'text-green-500';
  if (rating >= 6) return 'text-yellow-500';
  if (rating >= 4) return 'text-orange-500';
  return 'text-red-500';
};

/**
 * Convert array of objects to CSV
 * @param {array} data - Array of objects
 * @param {array} headers - Column headers
 * @returns {string} CSV content
 */
export const convertToCSV = (data, headers) => {
  const csv = [
    headers.join(','),
    ...data.map(row =>
      headers.map(header => `"${row[header] || ''}"`).join(',')
    ),
  ].join('\n');
  return csv;
};

/**
 * Debounce function
 * @param {function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Get genre names from genre IDs
 * @param {array} genreIds - Array of genre IDs
 * @param {object} genres - Genres mapping
 * @returns {array} Array of genre names
 */
export const getGenreNames = (genreIds, genres) => {
  if (!genreIds || !genres) return [];
  return genreIds.map(id => genres[id]).filter(Boolean);
};
