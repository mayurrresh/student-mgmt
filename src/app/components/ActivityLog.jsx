export default function ActivityLog({ logs = [] }) {
  const hasLogs = Array.isArray(logs) && logs.length > 0;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-black">
      <h3 className="text-lg font-semibold mb-4 text-purple-700">
        Recent Activity
      </h3>

      {hasLogs ? (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {logs.map((log, i) => (
            <li
              key={i}
              className="text-sm border-l-4 border-blue-600 pl-3 py-1 hover:bg-gray-50 transition-all duration-200 rounded"
            >
              {log}
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-gray-500 text-sm text-center py-4">
          No activity yet.
        </div>
      )}
    </div>
  );
}
