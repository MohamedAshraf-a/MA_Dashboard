// components/DashboardControls.js
export default function DashboardControls({ query, setQuery, pageSize, setPageSize, dark }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
        className={`p-2 rounded-md border w-full sm:w-1/2 ${dark ? "bg-gray-700 text-gray-200 border-gray-600" : "bg-gray-50 text-gray-800 border-gray-200"}`}
      />
      <div className="flex items-center gap-2">
        <label className="text-sm">Per page:</label>
        <select
          value={pageSize}
          onChange={e => setPageSize(Number(e.target.value))}
          className={`p-2 rounded-md border ${dark ? "bg-gray-700 text-gray-200 border-gray-600" : "bg-gray-50 text-gray-800 border-gray-200"}`}
        >
          {[5, 10, 15, 20].map(n => (<option key={n} value={n}>{n}</option>))}
        </select>
      </div>
    </div>
  );
}
