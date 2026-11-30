import { Link } from 'react-router-dom';

/**
 * ErrorState Component
 * Friendly message when a request fails or an item does not exist
 */
const ErrorState = ({ message = 'Something went wrong while loading this page.', onRetry }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center" role="alert">
    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">{message}</h3>
    <p className="text-gray-600 dark:text-gray-400 mb-6">Check your connection or try again.</p>
    <div className="flex gap-3">
      {onRetry && (
        <button onClick={onRetry} className="px-4 py-2 rounded-lg bg-primary text-white">
          Try again
        </button>
      )}
      <Link to="/" className="px-4 py-2 rounded-lg border border-gray-300 dark:border-dark-border text-gray-900 dark:text-gray-100">
        Back to home
      </Link>
    </div>
  </div>
);

export default ErrorState;
