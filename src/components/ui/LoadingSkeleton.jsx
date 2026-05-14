export default function LoadingSkeleton() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <tr key={i} className="animate-pulse border-b border-dark-800">
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-32" /></td>
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-48" /></td>
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-24" /></td>
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-24" /></td>
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-20" /></td>
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-20" /></td>
          <td className="px-4 py-3"><div className="h-4 bg-dark-800 rounded w-16" /></td>
          <td className="px-4 py-3"><div className="h-6 bg-dark-800 rounded w-16" /></td>
        </tr>
      ))}
    </>
  );
}
