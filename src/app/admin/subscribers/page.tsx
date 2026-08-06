'use client';

import { useState, useEffect } from 'react';

export default function SubscribersManagement() {
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/subscribe')
      .then(res => res.json())
      .then(data => {
        setSubscribers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Subscribers Management ({subscribers.length})</h1>
      <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 border-b">
            <tr>
              <th className="p-4">Email</th>
              <th className="p-4">Status</th>
              <th className="p-4">Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map(sub => (
              <tr key={sub.id} className="border-b">
                <td className="p-4 font-medium">{sub.email}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${sub.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {sub.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-500">{new Date(sub.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
