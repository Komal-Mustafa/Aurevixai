'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function CaseStudiesManagement() {
  const [caseStudies, setCaseStudies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudies = async () => {
    setLoading(true);
    const res = await fetch('/api/case-studies');
    const data = await res.json();
    setCaseStudies(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStudies();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/case-studies/${id}`, { method: 'DELETE' });
      toast.success('Deleted');
      fetchStudies();
    } catch (e) {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Case Studies Management</h1>
        <button className="bg-burgundy text-white px-4 py-2 rounded-lg" onClick={() => toast('Modal to be implemented')}>New Case Study</button>
      </div>
      <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 border-b">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Client</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {caseStudies.map(cs => (
              <tr key={cs.id} className="border-b">
                <td className="p-4">{cs.title}</td>
                <td className="p-4">{cs.client}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${cs.published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {cs.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="p-4 flex space-x-2">
                  <button className="text-blue-600" onClick={() => toast('Edit feature')}>Edit</button>
                  <button className="text-red-600" onClick={() => handleDelete(cs.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
