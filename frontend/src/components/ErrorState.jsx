import { AlertTriangle } from 'lucide-react';

export default function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="rounded-full bg-red-50 dark:bg-red-900/30 p-4">
        <AlertTriangle className="h-8 w-8 text-red-500 dark:text-red-400" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">Error</h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 max-w-sm">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-primary-600 dark:bg-primary-700 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
