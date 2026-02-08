export function StatusBadge({ status }) {
  const isPresent = status === 'Present';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isPresent
          ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20 dark:ring-green-500/30'
          : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 ring-1 ring-inset ring-red-600/20 dark:ring-red-500/30'
      }`}
    >
      {status}
    </span>
  );
}

export function DepartmentBadge({ department }) {
  return (
    <span className="inline-flex items-center rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ring-primary-600/20 dark:ring-primary-500/30">
      {department}
    </span>
  );
}
